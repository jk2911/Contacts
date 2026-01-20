using backend.Entities;
using Microsoft.EntityFrameworkCore;

namespace backend.Data
{
    public class DataContext : DbContext
    {
        public virtual DbSet<Contact> ContactsList { get; set; }
        public DataContext()
        {
            Database.EnsureCreated();
        }
        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            optionsBuilder
                .UseSqlServer(@"data source=localhost; Initial Catalog=Contacts; Integrated Security=True; 
                    trustservercertificate=True; MultipleActiveResultSets=True");
        }
    }
}
