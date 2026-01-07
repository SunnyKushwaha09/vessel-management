using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Reflection.Emit;
using vesselProject.Model;

namespace vesselProject.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        public DbSet<Vessel> Vessels { get; set; }
        public DbSet<VesselAuditLog> VesselAuditLogs { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Vessel>()
                .HasIndex(v => v.IMONumber)
                .IsUnique();

            modelBuilder.Entity<VesselAuditLog>()
                .HasKey(v => v.LogId);

            modelBuilder.Entity<VesselAuditLog>()
                .HasOne(v => v.Vessel)
                .WithMany(v => v.VesselAuditLogs)
                .HasForeignKey(v => v.VesselId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<VesselReportModel>(entity =>
            {
              
                entity.ToTable("VesselReports");

                entity.HasKey(e => e.id);


                entity.HasIndex(e => new { e.IMO_Number, e.Current_report_closing_time_LT_time })
                      .IsUnique()
                      .HasDatabaseName("IX_Unique_Vessel_Report");             
                entity.Property(e => e.Vessel_Name)
                      .HasMaxLength(250);

                entity.Property(e => e.Report_Type)
                      .HasMaxLength(100);

                entity.Property(e => e.CP_Consumption_mt)
                      .HasColumnType("float");

                entity.Property(e => e.Current_report_closing_time_LT_time)
                      .IsRequired();
            });

        }


    }
}
