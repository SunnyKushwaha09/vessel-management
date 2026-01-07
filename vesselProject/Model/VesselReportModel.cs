using MiniExcelLibs.Attributes;

namespace vesselProject.Model

{
    public class VesselReportModel
    {
        public long id { get; set; }
        public bool is_first_report_clientNode { get; set; }
        public string Vessel_Name { get; set; }
        public long IMO_Number { get; set; }
        public string Report_Type { get; set; }
        public string Voyage_No { get; set; }
        public double Report_Period { get; set; }
        public string Load_Condition { get; set; }
        public string Current_Port_Name { get; set; }
        public string Next_Port_IMOS { get; set; }
        public double Instructed_Speed_Value_knots { get; set; }
        public double CP_Consumption_mt { get; set; }
        public double Distance_To_Go_nm { get; set; }
        public double ME_1_Running_Hours { get; set; }
        public double AE_1_Running_Hours { get; set; }
        public double Fresh_Water_ROB { get; set; }
        public DateTime Current_report_closing_time_LT_time { get; set; }
        public string? status_clientNode { get; set; }
    }
}
