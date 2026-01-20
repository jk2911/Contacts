import React from 'react';
import logo from './logo.svg';
import { ContactList } from './Contacts/ContactsList'
import './App.css';
import { CreateContact } from './Components/CreateContact';

function App() {
  return (
    <div className="App">
      <div>
        Список контактов
      </div>
      <ContactList/>
      <CreateContact/>
    </div>
  );
}

export default App;
