import fs from 'fs';
import path from 'path';

const isVercel = Boolean(process.env.VERCEL);
const LOCAL_FARM_DIR = isVercel
  ? path.join('/tmp', 'farmer_records')
  : path.resolve(process.cwd(), 'farmer_records');

let memoryCache = null;

function isPersistentDatabaseConfigured() {
  return Boolean(process.env.MONGODB_URI && process.env.NODE_ENV === 'production');
}

function ensureDirectorySync() {
  try {
    if (!fs.existsSync(LOCAL_FARM_DIR)) {
      fs.mkdirSync(LOCAL_FARM_DIR, { recursive: true });
    }
    return true;
  } catch {
    return false;
  }
}

async function flushRecordAsync(filePath, payload, allFarms) {
  try {
    await fs.promises.mkdir(LOCAL_FARM_DIR, { recursive: true });
    await fs.promises.writeFile(filePath, JSON.stringify(payload, null, 2), 'utf8');
    const indexFile = path.join(LOCAL_FARM_DIR, 'all_registered_farms.json');
    await fs.promises.writeFile(indexFile, JSON.stringify(allFarms, null, 2), 'utf8');
  } catch {
    // Non-fatal in ephemeral or read-only environments
  }
}

export const localFarmStore = {
  getDirectoryPath() {
    return LOCAL_FARM_DIR;
  },

  isEphemeralStorage() {
    return Boolean(isVercel && !process.env.MONGODB_URI);
  },

  loadAllFarmRecords() {
    if (Array.isArray(memoryCache)) {
      return memoryCache;
    }
    try {
      if (!ensureDirectorySync()) {
        memoryCache = [];
        return memoryCache;
      }
      const files = fs.readdirSync(LOCAL_FARM_DIR);
      const farms = [];
      for (const file of files) {
        if (!file.endsWith('.json') || file === 'all_registered_farms.json') continue;
        try {
          const raw = fs.readFileSync(path.join(LOCAL_FARM_DIR, file), 'utf8');
          const parsed = JSON.parse(raw);
          if (parsed && parsed.id) {
            farms.push(parsed);
          }
        } catch {}
      }
      memoryCache = farms;
      return memoryCache;
    } catch {
      memoryCache = [];
      return memoryCache;
    }
  },

  saveFarmRecord(farm) {
    if (!farm || !farm.id) return null;
    const payload = {
      ...farm,
      savedToLocalJsonAt: new Date().toISOString()
    };

    const current = this.loadAllFarmRecords();
    const existingIdx = current.findIndex(f => f.id === farm.id);
    if (existingIdx >= 0) {
      current[existingIdx] = payload;
    } else {
      current.unshift(payload);
    }
    memoryCache = current;

    // Restrict local disk writes to dev/fallback mode (skip when production MongoDB is primary)
    if (isPersistentDatabaseConfigured()) {
      return null;
    }

    const safeId = String(farm.id).replace(/[^a-zA-Z0-9_-]/g, '_');
    const filePath = path.join(LOCAL_FARM_DIR, `${safeId}.json`);
    void flushRecordAsync(filePath, payload, [...memoryCache]);
    return filePath;
  },

  deleteFarmRecord(farmId) {
    if (!farmId) return false;
    const current = this.loadAllFarmRecords();
    memoryCache = current.filter(f => f.id !== farmId);

    if (isPersistentDatabaseConfigured()) {
      return true;
    }

    const safeId = String(farmId).replace(/[^a-zA-Z0-9_-]/g, '_');
    const filePath = path.join(LOCAL_FARM_DIR, `${safeId}.json`);
    const snapshot = [...memoryCache];
    void (async () => {
      try {
        await fs.promises.unlink(filePath).catch(() => {});
        const indexFile = path.join(LOCAL_FARM_DIR, 'all_registered_farms.json');
        await fs.promises.writeFile(indexFile, JSON.stringify(snapshot, null, 2), 'utf8');
      } catch {}
    })();
    return true;
  }
};
