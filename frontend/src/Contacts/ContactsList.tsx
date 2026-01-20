import { useState, useEffect } from "react";
import { IContact } from "../entity/Contact";
import { useContacts } from "../hooks/contact";
import axios, { AxiosError } from "axios";
import { Modal } from "../modal/Modal";

export function ContactList(){
    const {contacts, error, loading} = useContacts();
    const [name, setName] = useState("");
    const [job, setJob] = useState("");
    const [phone, setPhone] = useState("");
    const [birthday, setBirthday] = useState("");
    const [updateContact, setUpdateContact] = useState(false);

    const fetchDeleteContact = async (id: number) =>{
        try {
        const response = await axios.delete(
            "http://localhost:5000/DeleteContact?id=" + id,
        );
        window.location.reload();
        } catch (e: unknown) {
        const error = e as AxiosError;
        }
    }

    function updateContactModal(contact: IContact){
        setName(contact.name)
        setPhone(contact.mobilePhone)
        var date = new Date(contact.birthday);
        setBirthday(date.getDate()+"."+date.getMonth()+"."+date.getFullYear())
        setJob(contact.jobTitle)
        setUpdateContact(true)
    }
    

    return(
        <div>
            <Modal setActive={setUpdateContact} active={updateContact}>
                <input
          value={name}
          placeholder="Имя"
          onChange={(e) => setName(e.target.value)}
            />
            <input
          value={job}
          placeholder="Место работы"
          onChange={(e) => setJob(e.target.value)}
            />
            <input
          value={phone}
          placeholder="Телефон"
          onChange={(e) => setPhone(e.target.value)}
            />
            <input
          value={birthday}
          placeholder="Дата рождения"
          onChange={(e) => setBirthday(e.target.value)}
            />
            <button>Изменить контакт</button>
            </Modal>
            {contacts.map((contact)=>(
                <div>
                <div>{contact.name} {contact.jobTitle} {contact.mobilePhone}</div>
                <button onClick={() => fetchDeleteContact(contact.id)}>Удалить контакт</button>
                <button onClick={() => updateContactModal(contact)}>Редактировать</button>
                </div>
            ))}
        </div>
    )
}   