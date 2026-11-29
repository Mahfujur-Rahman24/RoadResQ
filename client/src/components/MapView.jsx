import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

L.Icon.Default.mergeOptions({ iconRetinaUrl: markerIcon2x, iconUrl: markerIcon, shadowUrl: markerShadow });

function MapController({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center && Number.isFinite(center[0]) && Number.isFinite(center[1])) {
      map.setView(center, zoom || 14, { animate: true });
    }
  }, [center?.[0], center?.[1], zoom, map]);
  return null;
}

function ClickHandler({ onLocationSelect }) {
  useMapEvents({
    click(event) {
      onLocationSelect?.({ lat: event.latlng.lat, lng: event.latlng.lng });
    }
  });
  return null;
}

export default function MapView({
  center = [23.8103, 90.4125],
  zoom = 12,
  markerPosition,
  markers = [],
  onLocationSelect,
  onMarkerClick,
  className = '',
  style = {}
}) {
  const safeCenter = Array.isArray(center) && center.length === 2 ? center : [23.8103, 90.4125];
  return (
    <div className={`roadresq-leaflet-map ${className}`} style={{ width: '100%', height: '100%', minHeight: 180, ...style }}>
      <MapContainer center={safeCenter} zoom={zoom} scrollWheelZoom style={{ width: '100%', height: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapController center={safeCenter} zoom={zoom} />
        <ClickHandler onLocationSelect={onLocationSelect} />
        {markerPosition && markerPosition.lat != null && markerPosition.lng != null && markerPosition.lat !== '' && markerPosition.lng !== '' && Number.isFinite(Number(markerPosition.lat)) && Number.isFinite(Number(markerPosition.lng)) && (
          <Marker position={[Number(markerPosition.lat), Number(markerPosition.lng)]}>
            <Popup>Selected accident location</Popup>
          </Marker>
        )}
        {markers.filter(item => item.lat != null && item.lng != null && item.lat !== '' && item.lng !== '' && Number.isFinite(Number(item.lat)) && Number.isFinite(Number(item.lng))).map((item, index) => (
          <Marker
            key={item.id || item.incidentNumber || index}
            position={[Number(item.lat), Number(item.lng)]}
            eventHandlers={{ click: () => onMarkerClick?.(item) }}
          >
            <Popup>
              <strong>Incident #{item.id || item.incidentNumber || '—'}</strong><br />
              {item.location || 'Location not provided'}<br />
              {item.status ? `Status: ${item.status}` : ''}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
