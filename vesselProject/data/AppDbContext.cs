using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Reflection.Emit;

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
        }


    }
}
