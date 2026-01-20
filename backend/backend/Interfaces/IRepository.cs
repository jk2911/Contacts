using backend.Entities;

namespace backend.Interfaces
{
    public interface IRepository
    {
        Task<IEnumerable<Contact>> GetContactsList();
        Task<Contact> GetContact(int id);
        void Create(Contact item);
        void Update(Contact item);
        void Delete(int id);
        void Save();
    }
}
