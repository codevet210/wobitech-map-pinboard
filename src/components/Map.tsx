import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
} from "react-leaflet";
import { Navigation, MapPin, Trash2, Move } from "lucide-react";
import { useRef } from "react";
import L from "leaflet";
import type { MapProps, DraggableMarkerProps, LatLng } from "../types";
import "leaflet/dist/leaflet.css";

// Fix default marker icon issue with Webpack
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Fix Leaflet default icon issue
// @ts-expect-error - Leaflet expects _getIconUrl to be deleted for custom icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

// Component to handle map clicks
interface MapClickHandlerProps {
  onMapClick: (latlng: LatLng) => void;
}

function MapClickHandler({ onMapClick }: MapClickHandlerProps) {
  useMapEvents({
    click: (e) => {
      onMapClick(e.latlng);
    },
  });
  return null;
}

// Draggable Marker Component
function DraggableMarker({ pin, onDragEnd, onDelete }: DraggableMarkerProps) {
  const markerRef = useRef<L.Marker>(null);

  const eventHandlers = {
    dragend() {
      const marker = markerRef.current;
      if (marker != null) {
        const position = marker.getLatLng();
        onDragEnd(pin.id, position.lat, position.lng);
      }
    },
  };

  return (
    <Marker
      position={[pin.lat, pin.lng]}
      draggable={true}
      eventHandlers={eventHandlers}
      ref={markerRef}
    >
      <Popup className="custom-popup">
        <div className="min-w-[220px]">
          <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-200">
            <MapPin className="w-5 h-5 text-indigo-600" />
            <h3 className="font-bold text-gray-800 text-base">Pin #{pin.id}</h3>
          </div>

          <div className="space-y-2 mb-3">
            <div className="flex items-start gap-2">
              <Navigation className="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0" />
              <p className="text-xs font-mono text-gray-700">
                {pin.lat.toFixed(5)}, {pin.lng.toFixed(5)}
              </p>
            </div>
            {pin.address ? (
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-gray-700 leading-relaxed">
                  {pin.address}
                </p>
              </div>
            ) : (
              <p className="text-xs text-gray-400 italic">Loading address...</p>
            )}
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-2 mb-3 flex items-center gap-2">
            <Move className="w-4 h-4 text-blue-600" />
            <p className="text-xs text-blue-700">Drag me to move!</p>
          </div>

          <button
            onClick={() => onDelete(pin.id)}
            className="w-full bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 flex items-center justify-center gap-2 hover:scale-105 active:scale-95"
          >
            <Trash2 className="w-4 h-4" />
            Delete Pin
          </button>
        </div>
      </Popup>
    </Marker>
  );
}

export default function Map({
  pins,
  onAddPin,
  onDragEnd,
  onDeletePin,
}: MapProps) {
  const defaultCenter: [number, number] = [51.505, -0.09]; // London coordinates
  const defaultZoom = 13;

  return (
    <div className="h-full w-full">
      <MapContainer
        center={defaultCenter}
        zoom={defaultZoom}
        className="h-full w-full rounded-lg shadow-lg"
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapClickHandler onMapClick={onAddPin} />

        {pins.map((pin) => (
          <DraggableMarker
            key={pin.id}
            pin={pin}
            onDragEnd={onDragEnd}
            onDelete={onDeletePin}
          />
        ))}
      </MapContainer>
    </div>
  );
}
