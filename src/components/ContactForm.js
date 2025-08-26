import { useState, useEffect } from 'react';
import axios from '../utils/axios';

export default function ContactForm({ contact, refresh }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '' });

  useEffect(() => {
    if (contact) setForm(contact);
  }, [contact]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (contact?._id) {
        await axios.put(`/contacts/${contact._id}`, form);
      } else {
        await axios.post('/contacts', form);
      }
      setForm({ name: '', email: '', phone: '' });
      refresh();
    } catch {
      alert('Error saving contact');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={form.name} placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input value={form.email} placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input value={form.phone} placeholder="Phone" onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      <button type="submit">{contact ? 'Update' : 'Add'} Contact</button>
    </form>
  );
}


