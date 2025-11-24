import { readContacts } from '../utils/readContacts.js';

export const countContacts = async () => {
  try {
    const contacts = await readContacts();
    const count = contacts.length;
    console.log(`Toplam iletişim sayısı: ${count}`);
    return count;
  } catch (error) {
    console.error('Hata:', error);
  }
};

countContacts();
