import { useEffect, useState } from "react";
import api from "../service/api";

interface Props {
  vesselId: number;
  onClose: () => void;
}

export default function VesselHistoryModal({ vesselId, onClose }: Props) {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get(`/vessels/${vesselId}/history`)
      .then(res => {
        setLogs(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [vesselId]);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg w-full max-w-md shadow-lg">
        <div className="p-4 border-b flex justify-between items-center">
          <h3 className="text-lg font-semibold">📜 Audit History</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            ✕
          </button>
        </div>

        <div className="p-4">
          {loading ? (
            <div className="flex justify-center p-8">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
            </div>
          ) : logs.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No history available</p>
          ) : (
            <ul className="space-y-3 max-h-64 overflow-y-auto pr-2">
              {logs.map(log => (
                <li key={log.logId} className="p-3 border rounded-lg hover:bg-gray-50">
                  <div className="font-medium text-gray-900">{log.action}</div>
                  <div className="text-sm text-gray-600 mt-1">
                    By <span className="font-medium">{log.performedBy}</span>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {new Date(log.timestamp).toLocaleString()}
                  </div>
                </li>
              ))}
            </ul>
          )}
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