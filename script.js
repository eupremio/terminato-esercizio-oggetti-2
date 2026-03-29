let name;
let number;
let check = Number(prompt("premi 1 se vuoi eliminare o aggiungere un contatto,\n premi 2 se vuoi modificare un contatto"));

let phoneBook = {
  contacts: [
    {
      name: "Gionni",
      number: 3335446632,
    },

    {
      name: "Angela",
      number: 5557768922,
    },

    {
      name: "Eleonora",
      number: 3420915401,
    },

    {
      name: "Salvatore",
      number: 3450275113,
    },
  ],

  showContacts() {
    this.contacts.forEach((contact) => {
      console.log(
        `contatto: ${contact.name}, numero telefonico: ${contact.number}`,
      );
    });
  },

  showContact(name) {
    let contact = this.contacts.find((contact) => contact.name == name);
    if (contact) {
      console.log(`contatto trovato: ${contact.name}, numero telefonico: ${contact.number}`);
    } else {
      console.log(`il contatto: ${name} non è più presente in rubrica`);
    }
  },

  removeAddContacts(name, number) {
    let contact = this.contacts.find((contact) => contact.name == name);
    let index = this.contacts.indexOf(contact);

    if (contact) {
      this.contacts.splice(index, 1);
      console.log(`è stato eliminato il contatto: ${contact.name}, con numero telefonico: ${contact.number}`);
    } else {
      this.contacts.push({ name: name, number: number });
      console.log(`contatto agiunto: ${name}, numero telefonico: ${number}`);
    }
  },

  editContact(name, number) {
    let contact = this.contacts.find((contact) => contact.name == name);
    if (contact) {
      contact.number = number;
      console.log(`contatto modificato: ${name}, numero telefonico modificato: ${number}`);
    } else {
      console.log(`il contatto: ${name}, che stai cercando non è presente in rubrica`);
    }
  },
};

switch (check) {
  case 1:
    name = prompt("inserisci il nome del contatto che vuoi eliminare o aggiungere");
    number = prompt("inserisci il numero del contatto che vuoi elimnare o aggiungere");
    phoneBook.removeAddContacts(name, number);
    phoneBook.showContact(name);
    break;
  case 2:
    name = prompt("inserisci il nome del contatto che vuoi modificare");
    number = prompt("inserisci il numero del contatto che vuoi modificare");
    phoneBook.editContact(name, number);
}

phoneBook.showContacts();
