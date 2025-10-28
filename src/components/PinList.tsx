import { Navigation, Trash2, MapPin, Loader2, Move } from "lucide-react";
import type { PinListProps } from "../types";

export default function PinList({ pins, onDeletePin }: PinListProps) {
  return (
    <div className="bg-white rounded-lg shadow-md h-full overflow-hidden flex flex-col">
      {/* Simple Header */}
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800">Pin Lists</h2>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        {pins.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center py-12 px-4">
            <MapPin
              className="w-16 h-16 text-gray-300 mb-4"
              strokeWidth={1.5}
            />
            <p className="text-gray-500 text-sm">No pins yet</p>
            <p className="text-gray-400 text-xs mt-1">
              Click on the map to add a pin
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {pins.map((pin, index) => (
              <div
                key={pin.id}
                className="pin-item group px-6 py-4 hover:bg-gray-50 transition-colors duration-150"
              >
                <div className="flex items-center gap-4">
                  {/* Pin Number Badge - Vertically Centered */}
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-semibold text-sm">
                      #{index + 1}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900 mb-1">
                      Pin #{pin.id}
                    </h3>

                    {/* Coordinates */}
                    <div className="flex items-center gap-1.5 text-gray-600 text-sm mb-1">
                      <Navigation className="w-3.5 h-3.5 flex-shrink-0" />
                      <span className="font-mono text-xs">
                        {Math.abs(pin.lat).toFixed(1)}°{pin.lat < 0 ? "S" : "N"}{" "}
                        {Math.abs(pin.lng).toFixed(1)}°{pin.lng < 0 ? "W" : "E"}
                      </span>
                    </div>

                    {/* Address */}
                    {pin.address ? (
                      <div className="flex items-start gap-1.5 text-gray-500 text-xs">
                        <MapPin className="w-3 h-3 flex-shrink-0 mt-0.5" />
                        <span className="line-clamp-2 leading-relaxed">
                          {pin.address}
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                        <Loader2 className="w-3 h-3 animate-spin" />
                        <span>Loading address...</span>
                      </div>
                    )}

                    {/* Draggable hint */}
                    <div className="flex items-center gap-1.5 text-blue-500 text-xs mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Move className="w-3 h-3 flex-shrink-0" />
                      <span className="font-medium">Drag on map to move</span>
                    </div>
                  </div>

                  {/* Delete Button - Vertically Centered */}
                  <button
                    onClick={() => onDeletePin(pin.id)}
                    className="flex-shrink-0 text-red-500 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors"
                    aria-label={`Delete pin ${pin.id}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
