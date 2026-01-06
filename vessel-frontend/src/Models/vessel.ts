export interface VesselAuditLog {
  logId: number;
  vesselId: number;
  action: string;
  performedBy: string;
  timestamp: string;
}

export interface Vessel {
  flagState: string;
  lastModifiedDate: string;
  id: number;
  vesselName: string;
  imoNumber: string;
  vesselType: string;
  vesselImageURL: string;
  status: string;
  createdAt: string;
  lastModifiedBy: string;
  vesselAuditLogs?: VesselAuditLog[];
}
