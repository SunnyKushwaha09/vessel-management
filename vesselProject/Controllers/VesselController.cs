using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using vesselProject.Data;
using vesselProject.Services;

namespace vesselProject.Controllers
{
    [ApiController]
    [Route("api/vessels")]
    public class VesselController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly ReportSyncService _syncService;


        public VesselController(AppDbContext context, ReportSyncService syncService)
        {
            _context = context;
            _syncService = syncService;
        }

        [HttpPost("sync-from-gmail")]
        public async Task<IActionResult> SyncFromGmail([FromServices] GmailAttachmentService gmailService)
        {
            try
            {
                // 1. Get the stream from Gmail (No manual file upload needed!)
                var stream = await gmailService.GetLatestReportStreamAsync();

                if (stream == null)
                    return NotFound("No email with an attachment was found from kushwahasunny94@gmail.com.");

                // 2. Process that stream into the Database
                await _syncService.ProcessGmailAttachmentAsync(stream);

                return Ok(new { message = "Data successfully pulled from Gmail and synced to SQL." });
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Gmail Sync Error: {ex.Message}");
            }
        }


        [HttpGet]
        public async Task<IActionResult> GetVessels()
        {
            try
            {
                var vessels = await _context.Vessels
                    .AsNoTracking()
                    .Select(v => new
                    {
                        v.Id,
                        v.VesselName,
                        v.IMONumber,
                        v.VesselType,
                        VesselImageURL = v.VesselImageURL ?? string.Empty,
                        v.Status,
                        v.CreatedAt,
                        v.LastModifiedBy
                    })
                    .ToListAsync();

                return Ok(vessels);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] VesselCreateDto dto)
        {
            try
            {
                var vessel = new Vessel
                {
                    VesselName = dto.VesselName,
                    IMONumber = dto.IMONumber,
                    VesselType = dto.VesselType,
                    VesselImageURL = dto.VesselImageURL,
                    Status = dto.Status,
                    CreatedAt = DateTime.UtcNow,
                    LastModifiedBy = dto.LastModifiedBy
                };

                _context.Vessels.Add(vessel);
                await _context.SaveChangesAsync();

                _context.VesselAuditLogs.Add(new VesselAuditLog
                {
                    VesselId = vessel.Id,
                    Action = "Created",
                    PerformedBy = dto.LastModifiedBy,
                    Timestamp = DateTime.UtcNow
                });

                await _context.SaveChangesAsync();
                return Ok(vessel);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] VesselDto dto)
        {
            var vessel = await _context.Vessels.FindAsync(id);
            if (vessel == null) return NotFound();

            vessel.VesselName = dto.VesselName;
            vessel.IMONumber = dto.IMONumber;
            vessel.VesselType = dto.VesselType;
            vessel.VesselImageURL = dto.VesselImageURL ?? vessel.VesselImageURL;
            vessel.Status = dto.Status;
            vessel.LastModifiedBy = dto.LastModifiedBy ?? "System";

            _context.VesselAuditLogs.Add(new VesselAuditLog
            {
                VesselId = vessel.Id,
                Action = "Updated",
                PerformedBy = dto.LastModifiedBy ?? "System",
                Timestamp = DateTime.UtcNow
            });

            await _context.SaveChangesAsync();
            return Ok(vessel);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id, [FromQuery] string? performedBy)
        {
            var vessel = await _context.Vessels.FindAsync(id);
            if (vessel == null) return NotFound();

            var user = string.IsNullOrWhiteSpace(performedBy)
                ? "System"
                : performedBy;

            _context.VesselAuditLogs.Add(new VesselAuditLog
            {
                VesselId = vessel.Id,
                Action = "Deleted",
                PerformedBy = user,
                Timestamp = DateTime.UtcNow
            });

            _context.Vessels.Remove(vessel);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        [HttpGet("{id}/history")]
        public async Task<IActionResult> History(int id)
        {
            var logs = await _context.VesselAuditLogs
                .AsNoTracking()
                .Where(l => l.VesselId == id)
                .OrderByDescending(l => l.Timestamp)
                .ToListAsync();

            return Ok(logs);
        }

        public class VesselDto
        {
            public string VesselName { get; set; } = string.Empty;
            public string IMONumber { get; set; } = string.Empty;
            public string VesselType { get; set; } = string.Empty;
            public string? VesselImageURL { get; set; }
            public string Status { get; set; } = "Active";
            public string? LastModifiedBy { get; set; }
        }

        public class VesselCreateDto
        {
            public string VesselName { get; set; } = string.Empty;
            public string IMONumber { get; set; } = string.Empty;
            public string VesselType { get; set; } = string.Empty;
            public string? VesselImageURL { get; set; }
            public string Status { get; set; } = string.Empty;
            public string LastModifiedBy { get; set; } = string.Empty;
        }

    }
}