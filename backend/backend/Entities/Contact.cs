using System.ComponentModel.DataAnnotations;

namespace backend.Entities
{
    public class Contact
    {
        [Key]
        public int Id { get; set; }
        public string Name { get; set; }
        public string JobTitle { get; set; }
        public string MobilePhone { get; set; }
        public DateTime Birthday { get; set; } 
    }
}
