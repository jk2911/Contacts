import axios, { AxiosError } from "axios";
import { useState } from "react";

export function CreateContact(){
    const [name, setName] = useState("");
    const [job, setjob] = useState("");
    const [phone, setPhone] = useState("");
    const [birthday, setBirthday] = useState("");

    const fetchCreateContact = async () =>{
        const form = new FormData();
        form.append("name", name);
        form.append("job", job);
        form.append("phone", phone);
        form.append("birthday", birthday);
        try {
        const response = await axios.post(
            "http://localhost:5000/CreateContact",
            form
        );
        window.location.reload();
        const message = response.data as String;
        } catch (e: unknown) {
        const error = e as AxiosError;
        const message = error.response?.data as String;
        }
    }
    return(
        <div>
            <input
          value={name}
          placeholder="Имя"
          onChange={(e) => setName(e.target.value)}
            />
            <input
          value={job}
          placeholder="Место работы"
          onChange={(e) => setjob(e.target.value)}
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
            <button onClick={fetchCreateContact}>Добавить контакт</button>
        </div>
    );
}