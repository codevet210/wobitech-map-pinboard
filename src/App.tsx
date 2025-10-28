import { MapPinned, MousePointerClick, Trash2 } from "lucide-react";
import Map from "./components/Map";
import PinList from "./components/PinList";
import { usePinStore } from "./store/usePinStore";
import type { LatLng } from "./types";
import "./App.css";

function App() {
  const { pins, addPin, updatePinPosition, deletePin, clearAllPins } =
    usePinStore();

  // Handle adding a new pin
  const handleAddPin = (latlng: LatLng): void => {
    addPin(latlng.lat, latlng.lng);
  };

  // Handle pin drag
  const handlePinDrag = (id: number, lat: number, lng: number): void => {
    updatePinPosition(id, lat, lng);
  };

  // Handle deleting a pin
  const handleDeletePin = (id: number): void => {
    deletePin(id);
  };

  // Handle clearing all pins
  const handleClearAll = (): void => {
    if (
      pins.length > 0 &&
      window.confirm("Are you sure you want to delete all pins?")
    ) {
      clearAllPins();
    }
  };

  return (
    <div className="h-screen w-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 p-2 sm:p-4">
      <div className="h-full max-w-7xl mx-auto flex flex-col">
        {/* Header */}
        <header className="mb-3 sm:mb-6 animate-fade-in">
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-2 sm:mb-3">
            <MapPinned className="w-8 h-8 sm:w-10 sm:h-10 text-indigo-600 animate-bounce-slow" />
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Map Pinboard
            </h1>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-gray-700">
            <div className="flex items-center gap-2">
              <MousePointerClick className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-500" />
              <p className="text-sm sm:text-base lg:text-lg font-medium">
                Click on map to drop a pin
              </p>
            </div>
            {pins.length > 0 && (
              <button
                onClick={handleClearAll}
                className="flex items-center gap-2 px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white text-sm rounded-lg transition-all duration-200 hover:scale-105 active:scale-95 shadow-md"
              >
                <Trash2 className="w-4 h-4" />
                Clear All
              </button>
            )}
          </div>
        </header>

        {/* Main Content */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4 min-h-0 overflow-hidden">
          {/* Map Section */}
          <div className="lg:col-span-2 h-full min-h-[300px] sm:min-h-[400px] order-1 lg:order-2">
            <Map
              pins={pins}
              onAddPin={handleAddPin}
              onDragEnd={handlePinDrag}
              onDeletePin={handleDeletePin}
            />
          </div>

          {/* Pin List Section */}
          <div className="lg:col-span-1 h-full min-h-[300px] sm:min-h-[400px] order-2 lg:order-1">
            <PinList pins={pins} onDeletePin={handleDeletePin} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
