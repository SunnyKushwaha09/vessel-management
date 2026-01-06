// VesselModal.tsx - Minimal Optimized Version
import { useState } from "react";
import api from "../service/api";
import type { Vessel } from "../Models/vessel";

interface Props {
  vessel: Vessel | null;
  onClose: () => void;
  onSaved: () => void;
}

export default function VesselModal({ vessel, onClose, onSaved }: Props) {
  const [form, setForm] = useState({
    vesselName: vessel?.vesselName ?? "",
    imoNumber: vessel?.imoNumber ?? "",
    vesselType: vessel?.vesselType ?? "",
    vesselImageURL: vessel?.vesselImageURL ?? "",
    status: vessel?.status ?? "Active",
  });

  const handleSave = async () => {
    if (vessel) {
      await api.put(`/vessels/${vessel.id}`, form);
    } else {
      await api.post("/vessels", form);
    }
    onSaved();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg w-full max-w-md">
        <div className="p-4 border-b">
          <h3 className="text-lg font-semibold">
            {vessel ? "Edit Vessel" : "Add Vessel"}
          </h3>
        </div>

        <div className="p-4 space-y-3">
          {Object.keys(form).map((field) => (
            <div key={field}>
              <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">
                {field.replace(/([A-Z])/g, ' $1').trim()}
              </label>
              <input
                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={form[field as keyof typeof form]}
                onChange={(e) => setForm({ ...form, [field]: e.target.value })}
              />
            </div>
          ))}
        </div>

        <div className="p-4 border-t flex justify-end space-x-2">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}