using backend.Entities;
using backend.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace backend.Data
{
    public class ContactRepository : IRepository
    {
        private DataContext _dataContext = new DataContext();
        public void Create(Contact item)
        {
            _dataContext.ContactsList.Add(item);
            Save();
        }

        public void Delete(int id)
        {
            var item = _dataContext.ContactsList.FirstOrDefault(x => x.Id == id);
            if (item == null)
                return;
            _dataContext.ContactsList.Remove(item);
            Save();
        }

        public async Task<Contact> GetContact(int id)
        {
            return await _dataContext.ContactsList.
                FirstOrDefaultAsync(x =>x.Id == id);
        }

        public async Task<IEnumerable<Contact>> GetContactsList()
        {
            return await _dataContext.ContactsList.ToListAsync();
        }

        public void Save()
        {
            _dataContext.SaveChanges();
        }

        public void Update(Contact item)
        {
            _dataContext.Entry(item).State = EntityState.Modified;
            Save();
        }
    }
}
