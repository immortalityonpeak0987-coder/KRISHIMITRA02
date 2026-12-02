import React, { useState, useEffect, useRef } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polygon,
  Circle,
  useMap,
  useMapEvents
} from 'react-leaflet';
import L from 'leaflet';
import {
  Layers,
  Maximize2,
  Minimize2,
  Navigation,
  RotateCcw,
  Search,
  MapPin,
  Droplets,
  Sprout,
  AlertTriangle,
  Globe,
  Eye,
  Compass,
  X
} from 'lucide-react';
import {
  GIS_ADMINISTRATIVE_HIERARCHY,
  GEO_ENTITY_TYPES,
  searchLocalGazetteer,
  searchGeographicLocations
} from '../../utils/gisDirectory';

// Documented, legitimate tile providers with full attribution
const BASE_LAYERS = {
  satellite: {
    id: 'satellite',
    label: 'Satellite (Esri World Imagery)',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics, USDA, USGS'
  },
  street: {
    id: 'street',
    label: 'Street Map (OpenStreetMap)',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  },
  terrain: {
    id: 'terrain',
    label: 'Terrain & Elevation (OpenTopoMap)',
    url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    attribution: 'Map data: &copy; OpenStreetMap contributors, SRTM | Map style: &copy; OpenTopoMap (CC-BY-SA)'
  }
};

// Custom SVG pin icon matching the KRISHI-MITRA palette
function createFarmIcon(isSelected, isCoastal) {
  const fill = isSelected ? '#2E7D32' : isCoastal ? '#DCC9A3' : '#78847B';
  const stroke = '#26332B';
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="40" viewBox="0 0 32 40">
      <path d="M16 2C8.82 2 3 7.82 3 15c0 9.75 13 23 13 23s13-13.25 13-23c0-7.18-5.82-13-13-13z" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>
      <circle cx="16" cy="15" r="5.5" fill="#FFFFFF"/>
    </svg>
  `;
  return L.divIcon({
    html: svg,
    className: 'krishi-mitra-custom-pin',
    iconSize: [32, 40],
    iconAnchor: [16, 38],
    popupAnchor: [0, -34]
  });
}

// Distinct Google Maps-style pin for searched locations / administrative centers
function createSearchLocationIcon(entityType) {
  const isBoundary = entityType === GEO_ENTITY_TYPES.ADMIN_BOUNDARY;
  const fill = isBoundary ? '#B07525' : '#C62828';
  const stroke = '#26332B';
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="44" viewBox="0 0 36 44">
      <path d="M18 2C10.27 2 4 8.27 4 16c0 10.5 14 25 14 25s14-14.5 14-25c0-7.73-6.27-14-14-14z" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>
      <circle cx="18" cy="16" r="6" fill="#FFFFFF"/>
      <circle cx="18" cy="16" r="2.8" fill="${fill}"/>
    </svg>
  `;
  return L.divIcon({
    html: svg,
    className: 'krishi-mitra-search-pin',
    iconSize: [36, 44],
    iconAnchor: [18, 42],
    popupAnchor: [0, -36]
  });
}

// Map viewport controller + tile error listener
function MapViewportController({ center, zoom, onTileError }) {
  const map = useMap();

  useEffect(() => {
    if (center && Array.isArray(center) && center.length === 2) {
      map.setView(center, zoom, { animate: true });
    }
  }, [center, zoom, map]);

  useMapEvents({
    tileerror() {
      if (onTileError) onTileError(true);
    },
    tileload() {
      if (onTileError) onTileError(false);
    }
  });

  return null;
}

// Coastal salinity hazard polygon covering Sundarbans deltaic corridor (South & North 24 Parganas)
const SUNDARBANS_SALINITY_CORRIDOR = [
  [22.38, 88.35],
  [22.42, 89.05],
  [21.65, 89.08],
  [21.62, 88.15]
];

export default function FarmMap({
  farms = [],
  activeFarm,
  onSelectFarm,
  satelliteData,
  climateData,
  riskData,
  selectedTemporalStep = null,
  height = '480px'
}) {
  const [baseLayer, setBaseLayer] = useState('satellite');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [overlayOpacity, setOverlayOpacity] = useState(0.55);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSearchingRemote, setIsSearchingRemote] = useState(false);
  const [searchError, setSearchError] = useState(null);
  const [selectedGeoLocation, setSelectedGeoLocation] = useState(null);
  const [tileWarning, setTileWarning] = useState(false);
  const [geoStatus, setGeoStatus] = useState(null);

  // Hierarchical Geographic Filter State (State -> District -> Block -> Village -> Farm)
  const [hierarchyState, setHierarchyState] = useState('West Bengal');
  const [hierarchyDistrict, setHierarchyDistrict] = useState(activeFarm?.district || 'Purba Bardhaman');
  const [hierarchyBlock, setHierarchyBlock] = useState(activeFarm?.block || 'Memari-I');
  const [hierarchyVillage, setHierarchyVillage] = useState(activeFarm?.village || 'Bagila');

  const searchContainerRef = useRef(null);
  const searchMarkerRef = useRef(null);

  // Toggleable GIS layers
  const [layers, setLayers] = useState({
    boundaries: true,
    ndvi: true,
    soilMoisture: true,
    rainfall: false,
    salinityZone: true
  });

  const activeCoords = activeFarm?.coordinates
    ? [activeFarm.coordinates.latitude, activeFarm.coordinates.longitude]
    : [23.2324, 87.8615];

  const [mapCenter, setMapCenter] = useState(activeCoords);
  const [mapZoom, setMapZoom] = useState(14);

  useEffect(() => {
    if (activeFarm?.coordinates) {
      setMapCenter([activeFarm.coordinates.latitude, activeFarm.coordinates.longitude]);
      setMapZoom(14);
      if (activeFarm.district) setHierarchyDistrict(activeFarm.district);
      if (activeFarm.block) setHierarchyBlock(activeFarm.block);
      if (activeFarm.village) setHierarchyVillage(activeFarm.village);
    }
  }, [activeFarm]);

  // Close autocomplete dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Auto-open popup when a searched location pin is placed
  useEffect(() => {
    if (selectedGeoLocation && searchMarkerRef.current) {
      try {
        searchMarkerRef.current.openPopup();
      } catch {
        // Safe ignore if map is mid-transition
      }
    }
  }, [selectedGeoLocation]);

  // Live autocomplete suggestions strictly from local gazetteer (zero external Nominatim calls while typing)
  useEffect(() => {
    const q = searchQuery.trim();
    if (!q) {
      setSearchSuggestions([]);
      setSearchError(null);
      return;
    }

    const immediateLocal = searchLocalGazetteer(q, farms, 6);
    setSearchSuggestions(immediateLocal);
  }, [searchQuery, farms]);

  const toggleLayer = (key) => {
    setLayers(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleResetToFarm = () => {
    setSelectedGeoLocation(null);
    setSearchError(null);
    if (activeFarm?.coordinates) {
      setMapCenter([activeFarm.coordinates.latitude, activeFarm.coordinates.longitude]);
      setMapZoom(15);
    }
  };

  const handleWestBengalOverview = () => {
    const wbState = GIS_ADMINISTRATIVE_HIERARCHY['West Bengal'];
    setSelectedGeoLocation({
      id: wbState.id,
      name: 'West Bengal State Overview',
      displayTitle: 'West Bengal',
      category: 'State',
      entityType: GEO_ENTITY_TYPES.ADMIN_BOUNDARY,
      state: 'West Bengal',
      address: 'West Bengal, Eastern India',
      coordinates: wbState.coordinates,
      zoom: 7,
      boundaryPolygon: wbState.boundaryPolygon,
      agroProfile: wbState.agroProfile
    });
    setMapCenter([22.9868, 87.8550]);
    setMapZoom(7);
  };

  const handleLocateUser = () => {
    if (!navigator.geolocation) {
      setGeoStatus('Location detection is not supported by this browser.');
      return;
    }
    setGeoStatus('Finding your location...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        setGeoStatus(`Location found: ${lat.toFixed(4)}°N, ${lon.toFixed(4)}°E`);
        setSelectedGeoLocation({
          id: 'gps-live-user',
          name: `My Live GPS Position (${lat.toFixed(4)}°N, ${lon.toFixed(4)}°E)`,
          displayTitle: 'My Live GPS Position',
          category: 'Live GPS Coordinate',
          entityType: GEO_ENTITY_TYPES.GEO_POINT,
          state: 'West Bengal',
          address: `Lat ${lat.toFixed(4)}°N, Lon ${lon.toFixed(4)}°E`,
          coordinates: { latitude: lat, longitude: lon },
          zoom: 15
        });
        setMapCenter([lat, lon]);
        setMapZoom(15);
      },
      () => {
        setGeoStatus('Location access was denied. Showing the selected plot.');
      },
      { timeout: 8000 }
    );
  };

  // Navigate to any selected search result or hierarchical geographic entity
  const handleSelectGeoEntity = (entity) => {
    if (!entity || !entity.coordinates) return;
    setSearchError(null);
    setIsSearchOpen(false);
    setSearchQuery(entity.displayTitle || entity.name);

    // Sync hierarchical selectors when applicable
    if (entity.state && GIS_ADMINISTRATIVE_HIERARCHY[entity.state]) {
      setHierarchyState(entity.state);
    }
    if (entity.district) {
      setHierarchyDistrict(entity.district);
    }
    if (entity.block) {
      setHierarchyBlock(entity.block);
    }
    if (entity.village) {
      setHierarchyVillage(entity.village);
    }

    // If the result corresponds to a registered farm plot, also switch activeFarm
    if (entity.farmId && onSelectFarm) {
      onSelectFarm(entity.farmId);
    }

    // Replace previous search location marker (preventing duplicate markers)
    setSelectedGeoLocation(entity);
    setMapCenter([entity.coordinates.latitude, entity.coordinates.longitude]);
    setMapZoom(entity.zoom || 14);
  };

  const handleSearchSubmit = async (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;

    setSearchError(null);

    // 1. Check current suggestions first
    if (searchSuggestions.length > 0) {
      handleSelectGeoEntity(searchSuggestions[0]);
      return;
    }

    // 2. Run hybrid local + OpenStreetMap Nominatim lookup
    setIsSearchingRemote(true);
    const results = await searchGeographicLocations(q, farms);
    setIsSearchingRemote(false);

    if (results.length > 0) {
      setSearchSuggestions(results);
      handleSelectGeoEntity(results[0]);
      return;
    }

    // 3. Invalid / unmatched search handling
    setIsSearchOpen(false);
    setSearchError(`No matching location found for "${q}". Try a village, block, district, station, airport, or landmark.`);
  };

  // Hierarchical cascade handlers: State -> District -> Block -> Village -> Farm
  const stateObj = GIS_ADMINISTRATIVE_HIERARCHY[hierarchyState] || GIS_ADMINISTRATIVE_HIERARCHY['West Bengal'];
  const districtsMap = stateObj?.districts || {};
  const districtObj = districtsMap[hierarchyDistrict] || Object.values(districtsMap)[0];
  const blocksMap = districtObj?.blocks || {};
  const blockObj = blocksMap[hierarchyBlock] || Object.values(blocksMap)[0];
  const villagesList = blockObj?.villages || [];

  const handleStateSelect = (stateName) => {
    setHierarchyState(stateName);
    const st = GIS_ADMINISTRATIVE_HIERARCHY[stateName];
    if (st) {
      handleSelectGeoEntity({
        id: st.id,
        name: `${st.name} (State Administrative Boundary)`,
        displayTitle: st.name,
        category: 'State',
        entityType: GEO_ENTITY_TYPES.ADMIN_BOUNDARY,
        state: st.name,
        address: `${st.name}, India`,
        coordinates: st.coordinates,
        zoom: st.zoom,
        boundaryPolygon: st.boundaryPolygon,
        agroProfile: st.agroProfile
      });
    }
  };

  const handleDistrictSelect = (distName) => {
    setHierarchyDistrict(distName);
    const dist = districtsMap[distName];
    if (dist) {
      const firstBlockName = Object.keys(dist.blocks || {})[0] || '';
      setHierarchyBlock(firstBlockName);
      const firstVillageName = dist.blocks?.[firstBlockName]?.villages?.[0]?.name || '';
      setHierarchyVillage(firstVillageName);

      handleSelectGeoEntity({
        id: dist.id,
        name: `${dist.name} District, ${hierarchyState}`,
        displayTitle: `${dist.name} District`,
        category: 'District',
        entityType: GEO_ENTITY_TYPES.ADMIN_BOUNDARY,
        state: hierarchyState,
        district: dist.name,
        address: `${dist.name} District, ${hierarchyState}`,
        coordinates: dist.coordinates,
        zoom: dist.zoom,
        boundaryPolygon: dist.boundaryPolygon,
        agroProfile: dist.agroProfile
      });
    }
  };

  const handleBlockSelect = (blockName) => {
    setHierarchyBlock(blockName);
    const blk = blocksMap[blockName];
    if (blk) {
      const firstVillageName = blk.villages?.[0]?.name || '';
      setHierarchyVillage(firstVillageName);

      handleSelectGeoEntity({
        id: blk.id,
        name: `${blk.name} Block, ${districtObj?.name || hierarchyDistrict}`,
        displayTitle: `${blk.name} Block`,
        category: 'Block',
        entityType: GEO_ENTITY_TYPES.ADMIN_BOUNDARY,
        state: hierarchyState,
        district: districtObj?.name || hierarchyDistrict,
        block: blk.name,
        address: `${blk.name} CD Block, ${districtObj?.name || hierarchyDistrict}, ${hierarchyState}`,
        coordinates: blk.coordinates,
        zoom: blk.zoom,
        boundaryPolygon: blk.boundaryPolygon,
        agroProfile: blk.agroProfile
      });
    }
  };

  const handleVillageSelect = (villageName) => {
    setHierarchyVillage(villageName);
    const vil = villagesList.find(v => v.name === villageName);
    if (vil) {
      handleSelectGeoEntity({
        id: vil.id,
        name: `${vil.name} Village (${blockObj?.name}, ${districtObj?.name})`,
        displayTitle: `${vil.name} Village`,
        category: 'Village',
        entityType: GEO_ENTITY_TYPES.GEO_POINT,
        state: hierarchyState,
        district: districtObj?.name,
        block: blockObj?.name,
        village: vil.name,
        address: `${vil.name}, ${blockObj?.name} Block, ${districtObj?.name}, ${hierarchyState}${vil.pinCode ? ` - ${vil.pinCode}` : ''}`,
        coordinates: vil.coordinates,
        zoom: vil.zoom || 14,
        boundaryPolygon: null,
        agroProfile: blockObj?.agroProfile || districtObj?.agroProfile
      });
    }
  };

  const handleHierarchyFarmSelect = (farmId) => {
    if (!farmId) return;
    const matchedFarm = farms.find(f => f.id === farmId);
    if (matchedFarm) {
      if (onSelectFarm) onSelectFarm(matchedFarm.id);
      handleSelectGeoEntity({
        id: `hier-farm-${matchedFarm.id}`,
        farmId: matchedFarm.id,
        name: `${matchedFarm.name} (${matchedFarm.village ? `${matchedFarm.village}, ` : ''}${matchedFarm.district})`,
        displayTitle: matchedFarm.name,
        category: 'Registered Farm Plot',
        entityType: GEO_ENTITY_TYPES.FARM_BOUNDARY,
        state: 'West Bengal',
        district: matchedFarm.district,
        block: matchedFarm.block,
        village: matchedFarm.village,
        address: `${matchedFarm.village ? `${matchedFarm.village}, ` : ''}${matchedFarm.block ? `${matchedFarm.block}, ` : ''}${matchedFarm.district}, West Bengal`,
        coordinates: matchedFarm.coordinates,
        zoom: 15,
        boundaryPolygon: matchedFarm.boundaryPolygon
      });
    }
  };

  // Date-synchronized observation values for map overlays
  const currentNdvi = selectedTemporalStep?.ndvi ?? satelliteData?.vegetationNdvi?.currentNdvi ?? 0.68;
  const activeObsDateLabel =
    selectedTemporalStep?.isoDate ||
    selectedTemporalStep?.displayDate ||
    selectedTemporalStep?.date ||
    satelliteData?.vegetationNdvi?.lastPassDate ||
    '2025-11-14';
  const activeSurfaceMoisture =
    selectedTemporalStep?.surfaceMoisture ||
    satelliteData?.smapSoilMoisture?.surfaceMoisture ||
    '0.28 cm³/cm³';
  const activeRootZoneMoisture =
    selectedTemporalStep?.rootZoneMoisture ||
    satelliteData?.smapSoilMoisture?.rootZoneMoisture ||
    '0.32 cm³/cm³';
  const activeSevenDayRain =
    selectedTemporalStep?.sevenDayRainfall ??
    satelliteData?.gpmRainfall?.sevenDayAccumulation ??
    2.4;
  const activeThirtyDayRain =
    selectedTemporalStep?.thirtyDayRainfall ??
    satelliteData?.gpmRainfall?.thirtyDayAccumulation ??
    58.2;

  const ndviColor =
    currentNdvi >= 0.65
      ? '#2E7D32'
      : currentNdvi >= 0.45
        ? '#A5D6A7'
        : currentNdvi >= 0.3
          ? '#DCC9A3'
          : '#C62828';

  const activeLayerConfig = BASE_LAYERS[baseLayer] || BASE_LAYERS.satellite;

  // Center Soil Moisture & Rainfall overlays on either the searched location or active farm plot
  const overlayAnchorCoords = selectedGeoLocation?.coordinates
    ? [selectedGeoLocation.coordinates.latitude, selectedGeoLocation.coordinates.longitude]
    : activeFarm?.coordinates
      ? [activeFarm.coordinates.latitude, activeFarm.coordinates.longitude]
      : [23.2324, 87.8615];

  const wrapperStyle = isFullscreen
    ? {
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: 'var(--color-background)',
        padding: '1rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem'
      }
    : {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem'
      };

  return (
    <div style={wrapperStyle} data-testid="krishi-mitra-farm-map">
      {/* Top map toolbar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.65rem',
          padding: '0.65rem 0.9rem',
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)'
        }}
      >
        {/* Base Layer Switcher */}
        <div className="flex items-center gap-1 flex-wrap">
          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginRight: '0.35rem', fontWeight: 600 }}>
            Base Map:
          </span>
          {Object.values(BASE_LAYERS).map(layer => (
            <button
              key={layer.id}
              type="button"
              onClick={() => setBaseLayer(layer.id)}
              className={`btn btn-sm ${baseLayer === layer.id ? 'btn-secondary' : 'btn-ghost'}`}
              style={{ padding: '0.3rem 0.65rem', fontSize: '0.76rem' }}
            >
              {layer.id === 'satellite' ? 'Satellite' : layer.id === 'street' ? 'Street' : 'Terrain'}
            </button>
          ))}
        </div>

        {/* Google Maps-Like Location Search with Autocomplete Dropdown */}
        <div
          ref={searchContainerRef}
          style={{ position: 'relative', flex: '1 1 250px', maxWidth: '370px' }}
        >
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-1">
            <div style={{ position: 'relative', width: '100%' }}>
              <input
                type="text"
                data-testid="gis-location-search-input"
                value={searchQuery}
                onFocus={() => setIsSearchOpen(true)}
                onChange={e => {
                  setSearchQuery(e.target.value);
                  setIsSearchOpen(true);
                  setSearchError(null);
                }}
                placeholder="Search farm, village, block, district, station, university..."
                aria-label="Search farm or location on map"
                style={{
                  width: '100%',
                  padding: '0.35rem 1.75rem 0.35rem 1.85rem',
                  fontSize: '0.78rem',
                  background: 'var(--color-background)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-sm)',
                  color: 'var(--color-text)'
                }}
              />
              <Search size={13} style={{ position: 'absolute', left: '0.55rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-primary)' }} />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search query"
                  onClick={() => {
                    setSearchQuery('');
                    setSearchSuggestions([]);
                    setSearchError(null);
                  }}
                  style={{
                    position: 'absolute',
                    right: '0.4rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--color-text-muted)',
                    cursor: 'pointer',
                    padding: '2px',
                    display: 'inline-flex',
                    alignItems: 'center'
                  }}
                >
                  <X size={12} />
                </button>
              )}
            </div>
            <button
              type="submit"
              data-testid="gis-location-search-submit"
              className="btn btn-sm btn-ghost"
              style={{ padding: '0.35rem 0.6rem', fontSize: '0.75rem' }}
            >
              {isSearchingRemote ? '...' : 'Go'}
            </button>
          </form>

          {/* Autocomplete Dropdown */}
          {isSearchOpen && (searchSuggestions.length > 0 || isSearchingRemote) && (
            <div
              data-testid="gis-search-suggestions"
              style={{
                position: 'absolute',
                top: 'calc(100% + 4px)',
                left: 0,
                right: 0,
                zIndex: 1200,
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border-strong)',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-lg)',
                maxHeight: '270px',
                overflowY: 'auto'
              }}
            >
              {searchSuggestions.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  data-testid={`gis-suggestion-${item.id}`}
                  onClick={() => handleSelectGeoEntity(item)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '0.5rem 0.7rem',
                    border: 'none',
                    borderBottom: '1px solid var(--color-border)',
                    background: 'transparent',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.15rem'
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-text)' }}>
                      {item.displayTitle || item.name}
                    </span>
                    <span
                      style={{
                        fontSize: '0.64rem',
                        fontWeight: 700,
                        padding: '0.1rem 0.38rem',
                        borderRadius: '4px',
                        background:
                          item.entityType === GEO_ENTITY_TYPES.ADMIN_BOUNDARY
                            ? 'var(--color-warning-bg)'
                            : 'var(--color-success-bg)',
                        color:
                          item.entityType === GEO_ENTITY_TYPES.ADMIN_BOUNDARY
                            ? 'var(--color-warning)'
                            : 'var(--color-primary)',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {item.category}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.address || `${item.district || ''}, ${item.state || 'West Bengal'}`}
                    </span>
                    <span className="tabular-nums" style={{ flexShrink: 0 }}>
                      {item.coordinates.latitude.toFixed(3)}°N, {item.coordinates.longitude.toFixed(3)}°E
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Viewport & GPS Controls */}
        <div className="flex items-center gap-1 flex-wrap">
          {selectedGeoLocation && (
            <button
              type="button"
              data-testid="gis-clear-search-pin"
              onClick={() => setSelectedGeoLocation(null)}
              className="btn btn-sm btn-ghost"
              style={{ color: 'var(--color-error)', borderColor: 'var(--color-border)' }}
              title="Clear Searched Location Pin"
            >
              <X size={13} />
              <span>Clear Pin</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleResetToFarm}
            className="btn btn-sm btn-ghost"
            title="Center on Selected Farm Plot"
          >
            <RotateCcw size={13} />
            <span>Focus Plot</span>
          </button>
          <button
            type="button"
            onClick={handleWestBengalOverview}
            className="btn btn-sm btn-ghost"
            title="Zoom to West Bengal Regional Overview"
          >
            <Globe size={13} />
            <span>WB Overview</span>
          </button>
          <button
            type="button"
            onClick={handleLocateUser}
            className="btn btn-sm btn-ghost"
            title="Detect Current GPS Coordinates"
          >
            <Navigation size={13} />
            <span>My GPS</span>
          </button>
          <button
            type="button"
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="btn btn-sm btn-secondary"
            aria-label={isFullscreen ? 'Exit Fullscreen Map' : 'Enter Fullscreen Map'}
          >
            {isFullscreen ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
            <span>{isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}</span>
          </button>
        </div>
      </div>

      {/* Hierarchical Geographic Navigation Bar: State -> District -> Block -> Village -> Farm */}
      <div
        data-testid="gis-hierarchy-bar"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.5rem',
          padding: '0.5rem 0.9rem',
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)',
          fontSize: '0.74rem'
        }}
      >
        <div className="flex items-center gap-2 flex-wrap" style={{ flex: 1 }}>
          <span style={{ color: 'var(--color-primary)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
            <Compass size={14} />
            Geographic Hierarchy:
          </span>

          {/* 1. State Selector */}
          <label className="flex items-center gap-1">
            <span style={{ color: 'var(--color-text-muted)', fontWeight: 600 }}>State:</span>
            <select
              aria-label="Hierarchy State"
              data-testid="hierarchy-select-state"
              value={hierarchyState}
              onChange={e => handleStateSelect(e.target.value)}
              style={{
                padding: '0.22rem 0.45rem',
                fontSize: '0.74rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--color-border)',
                background: 'var(--color-background)',
                color: 'var(--color-text)',
                fontWeight: 600
              }}
            >
              {Object.keys(GIS_ADMINISTRATIVE_HIERARCHY).map(st => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </label>

          <span style={{ color: 'var(--color-text-muted)' }}>→</span>

          {/* 2. District Selector */}
          <label className="flex items-center gap-1">
            <span style={{ color: 'var(--color-text-muted)', fontWeight: 600 }}>District:</span>
            <select
              aria-label="Hierarchy District"
              data-testid="hierarchy-select-district"
              value={districtObj?.name || ''}
              onChange={e => handleDistrictSelect(e.target.value)}
              style={{
                padding: '0.22rem 0.45rem',
                fontSize: '0.74rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--color-border)',
                background: 'var(--color-background)',
                color: 'var(--color-text)',
                fontWeight: 600
              }}
            >
              {Object.keys(districtsMap).map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </label>

          <span style={{ color: 'var(--color-text-muted)' }}>→</span>

          {/* 3. Block Selector */}
          <label className="flex items-center gap-1">
            <span style={{ color: 'var(--color-text-muted)', fontWeight: 600 }}>Block:</span>
            <select
              aria-label="Hierarchy Block"
              data-testid="hierarchy-select-block"
              value={blockObj?.name || ''}
              onChange={e => handleBlockSelect(e.target.value)}
              style={{
                padding: '0.22rem 0.45rem',
                fontSize: '0.74rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--color-border)',
                background: 'var(--color-background)',
                color: 'var(--color-text)',
                fontWeight: 600
              }}
            >
              {Object.keys(blocksMap).map(b => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </label>

          <span style={{ color: 'var(--color-text-muted)' }}>→</span>

          {/* 4. Village Selector */}
          <label className="flex items-center gap-1">
            <span style={{ color: 'var(--color-text-muted)', fontWeight: 600 }}>Village:</span>
            <select
              aria-label="Hierarchy Village"
              data-testid="hierarchy-select-village"
              value={hierarchyVillage}
              onChange={e => handleVillageSelect(e.target.value)}
              style={{
                padding: '0.22rem 0.45rem',
                fontSize: '0.74rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--color-border)',
                background: 'var(--color-background)',
                color: 'var(--color-text)',
                fontWeight: 600
              }}
            >
              {villagesList.map(v => (
                <option key={v.id} value={v.name}>{v.name}</option>
              ))}
            </select>
          </label>

          <span style={{ color: 'var(--color-text-muted)' }}>→</span>

          {/* 5. Farm Plot Selector */}
          <label className="flex items-center gap-1">
            <span style={{ color: 'var(--color-text-muted)', fontWeight: 600 }}>Farm:</span>
            <select
              aria-label="Hierarchy Farm Plot"
              data-testid="hierarchy-select-farm"
              value={activeFarm?.id || ''}
              onChange={e => handleHierarchyFarmSelect(e.target.value)}
              style={{
                padding: '0.22rem 0.45rem',
                fontSize: '0.74rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--color-border)',
                background: 'var(--color-background)',
                color: 'var(--color-text)',
                fontWeight: 600
              }}
            >
              {farms.map(f => (
                <option key={f.id} value={f.id}>
                  {f.name} ({f.village || f.district})
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Geometry Distinction Badge (Administrative Boundary vs Geographic Point vs Farm Plot) */}
        <span
          data-testid="gis-active-entity-badge"
          style={{
            fontSize: '0.68rem',
            fontWeight: 700,
            padding: '0.18rem 0.5rem',
            borderRadius: '999px',
            background:
              selectedGeoLocation?.entityType === GEO_ENTITY_TYPES.ADMIN_BOUNDARY
                ? 'var(--color-warning-bg)'
                : 'var(--color-success-bg)',
            color:
              selectedGeoLocation?.entityType === GEO_ENTITY_TYPES.ADMIN_BOUNDARY
                ? 'var(--color-warning)'
                : 'var(--color-primary)'
          }}
        >
          {selectedGeoLocation
            ? `${selectedGeoLocation.entityType}: ${selectedGeoLocation.displayTitle || selectedGeoLocation.name}`
            : `${GEO_ENTITY_TYPES.FARM_BOUNDARY}: ${activeFarm?.name || 'Active Plot'}`}
        </span>
      </div>

      {/* Map layer controls */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.65rem',
          padding: '0.55rem 0.9rem',
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)',
          fontSize: '0.76rem'
        }}
      >
        <div className="flex items-center gap-2 flex-wrap">
          <span style={{ color: 'var(--color-primary)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
            <Layers size={14} />
            Map Layers:
          </span>

          {[
            { key: 'boundaries', label: 'Plot Boundaries', color: '#2E7D32' },
            { key: 'ndvi', label: `Crop Greenness (${currentNdvi})`, color: '#A5D6A7' },
            { key: 'soilMoisture', label: `Soil Moisture (${activeSurfaceMoisture})`, color: '#78847B' },
            { key: 'rainfall', label: `Rainfall (${activeSevenDayRain} mm)`, color: '#2E7D32' },
            { key: 'salinityZone', label: 'Salinity Zone', color: '#DCC9A3' }
          ].map(item => (
            <button
              key={item.key}
              type="button"
              onClick={() => toggleLayer(item.key)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.25rem 0.6rem',
                borderRadius: 'var(--radius-sm)',
                border: layers[item.key] ? `1px solid ${item.color}` : '1px solid var(--color-border)',
                background: layers[item.key] ? 'var(--color-background)' : 'transparent',
                color: layers[item.key] ? 'var(--color-text)' : 'var(--color-text-muted)',
                fontWeight: layers[item.key] ? 600 : 400,
                fontSize: '0.75rem',
                cursor: 'pointer'
              }}
            >
              <span style={{ width: 8, height: 8, borderRadius: 2, background: item.color }} />
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        {/* Opacity Slider */}
        <div className="flex items-center gap-2">
          <Eye size={13} style={{ color: 'var(--color-text-muted)' }} />
          <span style={{ color: 'var(--color-text-muted)' }}>Layer opacity:</span>
          <input
            type="range"
            min="0.2"
            max="0.9"
            step="0.05"
            value={overlayOpacity}
            onChange={e => setOverlayOpacity(parseFloat(e.target.value))}
            aria-label="Map layer opacity"
            style={{ width: '80px', accentColor: 'var(--color-primary)' }}
          />
          <span className="tabular-nums" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
            {Math.round(overlayOpacity * 100)}%
          </span>
        </div>
      </div>

      {searchError && (
        <div
          data-testid="gis-search-error"
          style={{
            fontSize: '0.76rem',
            color: 'var(--color-error)',
            padding: '0.4rem 0.75rem',
            background: 'var(--color-error-bg)',
            border: '1px solid var(--color-error)',
            borderRadius: 'var(--radius-sm)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <span>{searchError}</span>
          <button
            type="button"
            onClick={() => setSearchError(null)}
            style={{ background: 'transparent', border: 'none', color: 'var(--color-error)', cursor: 'pointer', fontWeight: 700 }}
          >
            Dismiss
          </button>
        </div>
      )}

      {geoStatus && (
        <div style={{ fontSize: '0.76rem', color: 'var(--color-primary)', padding: '0.3rem 0.65rem', background: 'var(--color-success-bg)', borderRadius: 'var(--radius-sm)' }}>
          {geoStatus}
        </div>
      )}

      {tileWarning && (
        <div style={{ fontSize: '0.76rem', color: 'var(--color-warning)', padding: '0.35rem 0.65rem', background: 'var(--color-warning-bg)', borderRadius: 'var(--radius-sm)' }}>
          Some map tiles are loading slowly. Plot boundaries and local data remain available.
        </div>
      )}

      {/* Main Interactive Map Canvas */}
      <div
        style={{
          ...(isFullscreen ? { flex: 1, minHeight: 0 } : { height }),
          width: '100%',
          position: 'relative',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          border: '1px solid var(--color-border)',
          boxShadow: 'var(--shadow-md)'
        }}
      >
        <MapContainer
          center={mapCenter}
          zoom={mapZoom}
          scrollWheelZoom={true}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            key={activeLayerConfig.id}
            url={activeLayerConfig.url}
            attribution={activeLayerConfig.attribution}
          />
          <MapViewportController
            center={mapCenter}
            zoom={mapZoom}
            onTileError={setTileWarning}
          />

          {/* 1. Coastal Salinity Risk Corridor Overlay */}
          {layers.salinityZone && (
            <Polygon
              positions={SUNDARBANS_SALINITY_CORRIDOR}
              pathOptions={{
                color: '#DCC9A3',
                weight: 1.5,
                dashArray: '6 4',
                fillColor: '#DCC9A3',
                fillOpacity: overlayOpacity * 0.25
              }}
            >
              <Popup>
                <div style={{ fontSize: '0.8rem', lineHeight: 1.4 }}>
                  <strong style={{ color: '#B07525' }}>Sundarbans Coastal Salinity Zone</strong>
                  <div>Dry-Season Soil EC Screening: 4.0 – 8.0+ dS/m</div>
                  <div style={{ color: '#78847B', fontSize: '0.72rem', marginTop: '4px' }}>
                    Source: ICAR-CSSRI Canning &amp; SRTM Lowland Delta Boundary
                  </div>
                </div>
              </Popup>
            </Polygon>
          )}

          {/* 2. Regional Soil Moisture Estimate (Synchronized with Selected Observation Date) */}
          {layers.soilMoisture && (
            <Circle
              center={overlayAnchorCoords}
              radius={4500}
              pathOptions={{
                color: '#78847B',
                weight: 1.5,
                dashArray: '4 4',
                fillColor: '#78847B',
                fillOpacity: overlayOpacity * 0.18
              }}
            >
              <Popup>
                <div style={{ fontSize: '0.8rem' }}>
                  <strong style={{ color: '#2E7D32' }}>Satellite Soil Moisture (~9 km area)</strong>
                  <div>Observation Date: <strong>{activeObsDateLabel}</strong></div>
                  <div>Surface (0–5 cm): {activeSurfaceMoisture}</div>
                  <div>Root-Zone (0–100 cm): {activeRootZoneMoisture}</div>
                </div>
              </Popup>
            </Circle>
          )}

          {/* 3. Regional Rainfall Estimate (Synchronized with Selected Observation Date) */}
          {layers.rainfall && (
            <Circle
              center={overlayAnchorCoords}
              radius={5000}
              pathOptions={{
                color: '#2E7D32',
                weight: 1.5,
                fillColor: '#2E7D32',
                fillOpacity: overlayOpacity * 0.22
              }}
            >
              <Popup>
                <div style={{ fontSize: '0.8rem' }}>
                  <strong style={{ color: '#2E7D32' }}>Satellite Rainfall (~10 km area)</strong>
                  <div>Observation Date: <strong>{activeObsDateLabel}</strong></div>
                  <div>7-Day Accumulation: {activeSevenDayRain} mm</div>
                  <div>30-Day Total: {activeThirtyDayRain} mm</div>
                </div>
              </Popup>
            </Circle>
          )}

          {/* 4. Searched Location or Administrative Hierarchy Boundary & Marker (Single Active Instance) */}
          {selectedGeoLocation && (
            <React.Fragment key={`selected-geo-${selectedGeoLocation.id}`}>
              {selectedGeoLocation.boundaryPolygon && (
                <Polygon
                  positions={selectedGeoLocation.boundaryPolygon}
                  pathOptions={{
                    color: '#B07525',
                    weight: 2.5,
                    dashArray: '8 4',
                    fillColor: layers.ndvi ? ndviColor : '#DCC9A3',
                    fillOpacity: overlayOpacity * 0.28
                  }}
                />
              )}

              <Marker
                ref={searchMarkerRef}
                position={[
                  selectedGeoLocation.coordinates.latitude,
                  selectedGeoLocation.coordinates.longitude
                ]}
                icon={createSearchLocationIcon(selectedGeoLocation.entityType)}
              >
                <Popup>
                  <div data-testid="gis-search-marker-popup" style={{ minWidth: '225px', fontSize: '0.8rem', lineHeight: 1.45 }}>
                    <div style={{ fontSize: '0.68rem', fontWeight: 700, color: '#B07525', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      {selectedGeoLocation.entityType} • {selectedGeoLocation.category}
                    </div>
                    <div style={{ fontWeight: 800, fontSize: '0.92rem', color: '#2E7D32', margin: '2px 0 4px' }}>
                      {selectedGeoLocation.displayTitle || selectedGeoLocation.name}
                    </div>
                    {selectedGeoLocation.address && (
                      <div style={{ color: '#78847B', fontSize: '0.73rem', marginBottom: '6px' }}>
                        {selectedGeoLocation.address}
                      </div>
                    )}
                    <div className="tabular-nums" style={{ fontSize: '0.73rem', color: '#26332B', borderTop: '1px solid #E2E6DF', paddingTop: '5px' }}>
                      <div>
                        <strong>Coordinates:</strong>{' '}
                        {selectedGeoLocation.coordinates.latitude.toFixed(4)}°N,{' '}
                        {selectedGeoLocation.coordinates.longitude.toFixed(4)}°E
                      </div>
                      <div>
                        <strong>Obs. Date:</strong> {activeObsDateLabel} (NDVI {currentNdvi})
                      </div>
                      {selectedGeoLocation.agroProfile && (
                        <>
                          <div><strong>Soil:</strong> {selectedGeoLocation.agroProfile.dominantSoil}</div>
                          <div><strong>Key Crops:</strong> {selectedGeoLocation.agroProfile.typicalCrops}</div>
                          <div><strong>Salinity:</strong> {selectedGeoLocation.agroProfile.salinityStatus}</div>
                        </>
                      )}
                    </div>
                  </div>
                </Popup>
              </Marker>
            </React.Fragment>
          )}

          {/* 5. All Farm Markers & Plot Boundary Polygons */}
          {farms.map(farm => {
            const isSelected = activeFarm && farm.id === activeFarm.id;
            const isCoastal = String(farm.district).includes('24 Parganas') || String(farm.id).includes('gosaba');
            const poly = farm.boundaryPolygon || [
              [farm.coordinates.latitude + 0.0018, farm.coordinates.longitude - 0.0022],
              [farm.coordinates.latitude + 0.0018, farm.coordinates.longitude + 0.0022],
              [farm.coordinates.latitude - 0.0018, farm.coordinates.longitude + 0.0022],
              [farm.coordinates.latitude - 0.0018, farm.coordinates.longitude - 0.0022]
            ];

            return (
              <React.Fragment key={farm.id}>
                {(layers.boundaries || layers.ndvi) && (
                  <Polygon
                    positions={poly}
                    pathOptions={{
                      color: isSelected ? '#2E7D32' : '#78847B',
                      weight: isSelected ? 3 : 2,
                      fillColor: layers.ndvi ? (isSelected ? ndviColor : '#2E7D32') : '#2E7D32',
                      fillOpacity: layers.ndvi ? overlayOpacity : 0.25
                    }}
                    eventHandlers={{
                      click() {
                        if (onSelectFarm && !isSelected) onSelectFarm(farm.id);
                      }
                    }}
                  />
                )}

                <Marker
                  position={[farm.coordinates.latitude, farm.coordinates.longitude]}
                  icon={createFarmIcon(isSelected, isCoastal)}
                  eventHandlers={{
                    click() {
                      if (onSelectFarm && !isSelected) onSelectFarm(farm.id);
                    }
                  }}
                >
                  <Popup>
                    <div style={{ minWidth: '210px', fontSize: '0.8rem', lineHeight: 1.45 }}>
                      <div style={{ fontWeight: 800, fontSize: '0.92rem', color: '#2E7D32', marginBottom: '2px' }}>
                        {farm.name}
                      </div>
                      <div style={{ color: '#78847B', fontWeight: 600, marginBottom: '6px' }}>
                        {farm.village ? `${farm.village}, ` : ''}{farm.district}, West Bengal
                      </div>
                      <div className="tabular-nums" style={{ fontSize: '0.74rem', color: '#78847B' }}>
                        <div><strong>Coords:</strong> {farm.coordinates.latitude.toFixed(4)}°N, {farm.coordinates.longitude.toFixed(4)}°E</div>
                        <div><strong>Area:</strong> {farm.area} {farm.areaUnit} ({farm.areaInAcres} Acres)</div>
                        <div><strong>Crop:</strong> {farm.mainCrop}</div>
                        <div><strong>Soil:</strong> {farm.soilType}</div>
                        <div><strong>Pass Date:</strong> {activeObsDateLabel} (NDVI {currentNdvi})</div>
                      </div>
                      {!isSelected && onSelectFarm && (
                        <button
                          type="button"
                          onClick={() => onSelectFarm(farm.id)}
                          className="btn btn-sm btn-primary"
                          style={{ width: '100%', marginTop: '8px', padding: '0.3rem 0.5rem', fontSize: '0.74rem' }}
                        >
                          Switch to This Farm
                        </button>
                      )}
                    </div>
                  </Popup>
                </Marker>
              </React.Fragment>
            );
          })}
        </MapContainer>

        {/* Bottom crop greenness legend */}
        <div
          style={{
            position: 'absolute',
            bottom: '12px',
            left: '12px',
            right: '12px',
            zIndex: 500,
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
            padding: '0.5rem 0.85rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.75rem',
            fontSize: '0.74rem'
          }}
        >
          <div className="flex items-center gap-2">
            <span style={{ color: 'var(--color-text)', fontWeight: 700 }}>
              Historical Pass Metric Overlay ({activeObsDateLabel} • static reference basemap):
            </span>
            <div className="flex items-center gap-1">
              {[
                { val: 'Low', color: '#C62828' },
                { val: 'Fair', color: '#B07525' },
                { val: 'Good', color: '#DCC9A3' },
                { val: 'Healthy', color: '#2E7D32' }
              ].map(s => (
                <span key={s.val} className="flex items-center gap-1" style={{ marginRight: '0.4rem' }}>
                  <span style={{ width: 14, height: 8, borderRadius: 2, background: s.color, display: 'inline-block' }} />
                  <span style={{ color: 'var(--color-text-muted)' }}>{s.val}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="tabular-nums" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
            {selectedGeoLocation
              ? `Selected: ${selectedGeoLocation.coordinates.latitude.toFixed(4)}°N, ${selectedGeoLocation.coordinates.longitude.toFixed(4)}°E`
              : `Plot: ${activeCoords[0].toFixed(4)}°N, ${activeCoords[1].toFixed(4)}°E`}
          </div>
        </div>
      </div>
    </div>
  );
}
