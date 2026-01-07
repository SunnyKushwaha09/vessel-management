using Dapper;
using Microsoft.Data.SqlClient;
using System.Data;
using vesselProject.Model;
using Microsoft.Extensions.Configuration;
using System.Threading.Tasks;
using System.Collections.Generic; // Added for List

namespace vesselProject.data.Repositories
{
    public class VesselRepository
    {
        private readonly string _connectionString;

        public VesselRepository(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("DefaultConnection");
        }

        public async Task InsertReportsAsync(List<VesselReportModel> reports)
        {
            using (IDbConnection db = new SqlConnection(_connectionString))
            {
                foreach (var report in reports)
                {
                    
                    if (report.Current_report_closing_time_LT_time < new DateTime(1753, 1, 1))
                    {
                        
                        report.Current_report_closing_time_LT_time = new DateTime(1753, 1, 1);

                        
                    }

                    await db.ExecuteAsync("sp_VesselReports", report, commandType: CommandType.StoredProcedure);
                }
            }
        }
    }
}