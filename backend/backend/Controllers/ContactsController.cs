using backend.Controllers.Base;
using backend.Entities;
using backend.Interfaces;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Identity.Client;

namespace backend.Controllers
{
    public class ContactsController : BaseApiController
    {
        private readonly IRepository _contacts;
        public ContactsController(IRepository contacts)
        {
            _contacts = contacts;
        }
        [HttpGet]
        [Route("/Contacts")]
        public async Task<IEnumerable<Contact>> GetContacts()
        {
            return await _contacts.GetContactsList();
        }
        [HttpPost]
        [Route("/CreateContact")]
        public async Task<ActionResult> CreateContact()
        {
            var req = Request;
            var contact = new Contact
            {
                Name = req.Form["Name"],
                JobTitle = req.Form["Job"],
                MobilePhone = req.Form["Phone"],
                Birthday = DateTime.Parse(req.Form["Birthday"])
            };

            _contacts.Create(contact);

            return Ok("Контакт создан");
        }
        [HttpDelete]
        [Route("/DeleteContact")]
        public async Task<ActionResult> DeleteContact(int id) 
        {
            _contacts.Delete(id);
            return Ok("Контакт успешно удален");
        }
        [HttpPut]
        [Route("/UpdateContact")]
        public ActionResult UpdateContact(Contact contact)
        {
            _contacts.Update(contact);
            return Ok("Контакт обновлен");
        }
    }
}
