// src/pages/Dashboard.js
import { useState, useEffect } from 'react';
import { TextField, Button, Typography, Box, Container, List, ListItem, ListItemText } from '@mui/material';
import axios from 'axios';

export default function Dashboard() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [editingId, setEditingId] = useState(null);

  const token = localStorage.getItem('token');

  const fetchContacts = async () => {
    const res = await axios.get('http://localhost:5000/api/contacts', {
      headers: { Authorization: `Bearer ${token}` },
    });
    setContacts(res.data);
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleAddOrEdit = async () => {
    if (editingId) {
      await axios.put(`http://localhost:5000/api/contacts/${editingId}`, form, {
        headers: { Authorization: `Bearer ${token}` },
      });
    } else {
      await axios.post('http://localhost:5000/api/contacts', form, {
        headers: { Authorization: `Bearer ${token}` },
      });
    }
    setForm({ name: '', email: '', phone: '' });
    setEditingId(null);
    fetchContacts();
  };

  const handleEdit = (contact) => {
    setForm(contact);
    setEditingId(contact._id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/contacts/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchContacts();
  };

  return (
    <Container>
      <Typography variant="h4" sx={{ mt: 4 }}>Dashboard</Typography>

      <Box sx={{ display: 'flex', gap: 2, my: 2 }}>
        <TextField label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <TextField label="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <TextField label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <Button variant="contained" onClick={handleAddOrEdit}>
          {editingId ? 'Update' : 'Add'}
        </Button>
      </Box>

      <List>
        {contacts.map((contact) => (
          <ListItem key={contact._id} divider>
            <ListItemText
              primary={`${contact.name} | ${contact.email} | ${contact.phone}`}
            />
            <Button size="small" onClick={() => handleEdit(contact)}>Edit</Button>
            <Button size="small" color="error" onClick={() => handleDelete(contact._id)}>Delete</Button>
          </ListItem>
        ))}
      </List>
    </Container>
  );
}
