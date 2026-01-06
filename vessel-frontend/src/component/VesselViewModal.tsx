// VesselViewModal.tsx - Minimal Optimized Version
import type { Vessel } from "../Models/vessel";

interface Props {
  vessel: Vessel;
  onClose: () => void;
}

export default function VesselViewModal({ vessel, onClose }: Props) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg w-full max-w-lg">
        <div className="p-4 border-b flex justify-between items-center">
          <h3 className="text-lg font-semibold">Vessel Details</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            ✕
          </button>
        </div>

        <div className="p-4 space-y-4">
          {vessel.vesselImageURL && (
            <img
              src={vessel.vesselImageURL}
              alt={vessel.vesselName}
              className="w-full h-48 object-cover rounded-lg"
              onError={(e) => e.currentTarget.src = "https://placehold.co/600x300?text=No+Image"}
            />
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Name</p>
              <p className="font-medium">{vessel.vesselName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">IMO</p>
              <p className="font-mono">{vessel.imoNumber}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Type</p>
              <p className="font-medium">{vessel.vesselType}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Status</p>
              <span className={`px-2 py-1 rounded text-sm font-medium ${
                vessel.status.toLowerCase() === "active" 
                  ? "bg-green-100 text-green-800" 
                  : "bg-red-100 text-red-800"
              }`}>
                {vessel.status}
              </span>
            </div>
          </div>

          <div className="pt-4 border-t">
            <p className="text-sm text-gray-500">Created</p>
            <p>{new Date(vessel.createdAt).toLocaleDateString()}</p>
          </div>
        </div>

        <div className="p-4 border-t">
          <button
            onClick={onClose}
            className="w-full py-2 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}