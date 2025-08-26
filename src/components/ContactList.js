import { useEffect, useState } from 'react';
import axios from '../utils/axios';

export default function ContactList({ onEdit }) {
  const [contacts, setContacts] = useState([]);

  const fetchContacts = async () => {
    const res = await axios.get('/contacts');
    setContacts(res.data);
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const deleteContact = async (id) => {
    await axios.delete(`/contacts/${id}`);
    fetchContacts();
  };

  return (
    <ul>
      {contacts.map((c) => (
        <li key={c._id}>
          {c.name} | {c.email} | {c.phone}
          <button onClick={() => onEdit(c)}>Edit</button>
          <button onClick={() => deleteContact(c._id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}

