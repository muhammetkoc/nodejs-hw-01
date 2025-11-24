import { createFakeContact } from '../utils/createFakeContact.js';
import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

export const addOneContact = async () => {
  try {
    const contacts = await readContacts();
    const newContact = createFakeContact();
    contacts.push(newContact);
    await writeContacts(contacts);

    console.log('Bir yeni iletişim bilgisi eklendi.');
    console.log(newContact);
  } catch (error) {
    console.error('Hata:', error);
  }
};

addOneContact();
