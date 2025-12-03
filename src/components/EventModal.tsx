import { X } from "lucide-react";
import seatingChart from "figma:asset/d97b94478d39f3892a2956d3dff99af69b927b15.png";

interface EventModalProps {
  event: {
    title: string;
  } | null;
  onClose: () => void;
}

export function EventModal({ event, onClose }: EventModalProps) {
  if (!event) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="bg-[#1a1a1a] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-gray-800 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 hover:bg-cyan-500 rounded-full flex items-center justify-center transition-all duration-300"
          aria-label="Cerrar"
        >
          <X className="w-5 h-5 text-white" />
        </button>

        {/* Content */}
        <div className="p-6 md:p-8">
          {/* Title */}
          <h2 className="text-cyan-500 mb-6 text-center">{event.title}</h2>

          {/* Seating Chart Image */}
          <div className="mb-6 rounded-xl overflow-hidden border border-gray-700">
            <img 
              src={seatingChart} 
              alt="Mapa de asientos"
              className="w-full h-auto"
            />
          </div>

          {/* Reserve Button */}
          <button className="w-full bg-cyan-500 hover:bg-cyan-600 text-white py-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/20">
            Reservar Entradas
          </button>
        </div>
      </div>
    </div>
  );
}