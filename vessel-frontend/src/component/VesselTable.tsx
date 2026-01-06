
import { useEffect, useState } from "react";
import api from "../service/api";
import VesselModal from "./VesselModal";
import type { Vessel } from "../Models/vessel";
import VesselViewModal from "./VesselViewModal";
import VesselHistoryModal from "./VesselModelHistory";

export default function VesselTable() {
  const [vessels, setVessels] = useState<Vessel[]>([]);
  const [openModal, setOpenModal] = useState(false);
  const [selectedVessel, setSelectedVessel] = useState<Vessel | null>(null);
  const [viewVessel, setViewVessel] = useState<Vessel | null>(null);
  const [historyVesselId, setHistoryVesselId] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  const loadVessels = async () => {
    setLoading(true);
    const res = await api.get<Vessel[]>("/vessels");
    setVessels(res.data);
    setLoading(false);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this vessel?")) return;
    await api.delete(`/vessels/${id}`);
    await loadVessels();
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'maintenance': return 'bg-yellow-100 text-yellow-800';
      case 'offline': return 'bg-red-100 text-red-800';
       case 'NotValid': return ' bg-green-100 text-green-200';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredVessels = vessels.filter(v =>
    v.vesselName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.imoNumber.includes(searchTerm)
  );

  useEffect(() => { loadVessels(); }, []);

  return (
    <div className="bg-white rounded-lg shadow border">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 p-4">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold text-white">Vessel Management</h1>
          <button
            onClick={() => { setSelectedVessel(null); setOpenModal(true); }}
            className="bg-white text-blue-900 hover:bg-blue-50 px-4 py-2 rounded-lg font-medium"
          >
            + Add Vessel
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="p-4 border-b">
        <input
          type="text"
          placeholder="Search vessels..."
          className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="p-4">
        {loading ? (
          <div className="flex justify-center p-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-3 text-left text-sm font-semibold">Vessel</th>
                  <th className="p-3 text-left text-sm font-semibold">IMO</th>
                  <th className="p-3 text-left text-sm font-semibold">Status</th>
                  <th className="p-3 text-left text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredVessels.map((vessel) => (
                  <tr key={vessel.id} className="hover:bg-gray-50">
                    <td className="p-3">
                      <div>
                        <p className="font-medium">{vessel.vesselName}</p>
                        <p className="text-sm text-gray-500">{vessel.vesselType}</p>
                      </div>
                    </td>
                    <td className="p-3 font-mono">{vessel.imoNumber}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(vessel.status)}`}>
                        {vessel.status}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => setViewVessel(vessel)}
                          className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                          title="View Details"
                        >
                          👁️
                        </button>
                        <button
                          onClick={() => { setSelectedVessel(vessel); setOpenModal(true); }}
                          className="p-1 text-yellow-600 hover:bg-yellow-50 rounded"
                          title="Edit"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => setHistoryVesselId(vessel.id)}
                          className="p-1 text-purple-600 hover:bg-purple-50 rounded"
                          title="View History"
                        >
                          📜
                        </button>
                        <button
                          onClick={() => handleDelete(vessel.id)}
                          className="p-1 text-red-600 hover:bg-red-50 rounded"
                          title="Delete"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {filteredVessels.length === 0 && !loading && (
          <div className="text-center py-8 text-gray-500">
            No vessels found
          </div>
        )}
      </div>

      {/* Modals */}
      {openModal && (
        <VesselModal
          vessel={selectedVessel}
          onClose={() => setOpenModal(false)}
          onSaved={loadVessels}
        />
      )}

      {viewVessel && (
        <VesselViewModal
          vessel={viewVessel}
          onClose={() => setViewVessel(null)}
        />
      )}

      {historyVesselId && (
        <VesselHistoryModal
          vesselId={historyVesselId}
          onClose={() => setHistoryVesselId(null)}
        />
      )}
    </div>
  );
}