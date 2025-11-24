import { readContacts } from '../utils/readContacts.js';

export const getAllContacts = async () => {
  try {
    const contacts = await readContacts();
    console.log('Tüm iletişim bilgileri:');
    console.table(contacts);
    return contacts;
  } catch (error) {
    console.error('Hata:', error);
  }
};

getAllContacts();
