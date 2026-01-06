using System.Text.Json.Serialization;

public class Vessel
{
    public int Id { get; set; }
    public string VesselName { get; set; }
    public string IMONumber { get; set; }
    public string VesselType { get; set; }
    public string VesselImageURL { get; set; }
    public string Status { get; set; }
    public DateTime CreatedAt { get; set; }
    public string LastModifiedBy { get; set; }

    // ✅ Backend-only
    [JsonIgnore]
    public ICollection<VesselAuditLog> VesselAuditLogs { get; set; }
}
