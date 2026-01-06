using System.Text.Json.Serialization;

public class VesselAuditLog
{
    public int LogId { get; set; }
    public int VesselId { get; set; }
    public string Action { get; set; }
    public string PerformedBy { get; set; }
    public DateTime Timestamp { get; set; }

    // Prevent circular reference
    [JsonIgnore]
    public Vessel Vessel { get; set; }
}
