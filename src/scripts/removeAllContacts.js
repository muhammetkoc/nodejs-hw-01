import { writeContacts } from '../utils/writeContacts.js';

export const removeAllContacts = async () => {
  try {
    await writeContacts([]);
    console.log('Tüm iletişim bilgileri silindi.');
  } catch (error) {
    console.error('Hata:', error);
  }
};

removeAllContacts();
