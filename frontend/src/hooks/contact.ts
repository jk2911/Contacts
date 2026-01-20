import axios, { AxiosError } from "axios";
import { useState, useEffect } from "react";
import { IContact } from "../entity/Contact";

export function useContacts() {
  const [contacts, setContacts] = useState<IContact[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchContacts() {
    try {
      setLoading(true);
      const response = await axios.get<IContact[]>(
        "http://localhost:5000/Contacts"
      );
      setContacts(response.data);
    } catch (e: unknown) {
      const error = e as AxiosError;
      setLoading(false);
      setError(error.message);
    }
  }

  useEffect(() => {
    fetchContacts();
  }, []);
  return { contacts, error, loading };
}