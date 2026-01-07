using MiniExcelLibs;
using vesselProject.Model;
using vesselProject.data.Repositories;

namespace vesselProject.Services
{
    public class ReportSyncService
    {
        private readonly VesselRepository _repository;
        public ReportSyncService(VesselRepository repository) => _repository = repository;

        public async Task ProcessGmailAttachmentAsync(Stream fileStream)
        {
            
            var rows = await fileStream.QueryAsync<VesselReportModel>();
            var records = rows.ToList();

            if (records.Any())
            {
                await _repository.InsertReportsAsync(records);
            }
        }
    }
}