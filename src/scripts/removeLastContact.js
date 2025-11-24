import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

export const removeLastContact = async () => {
  try {
    const contacts = await readContacts();

    if (contacts.length === 0) {
      console.log('Silinecek iletişim bilgisi yok.');
      return;
    }

    const removedContact = contacts.pop();
    await writeContacts(contacts);

    console.log('Son iletişim bilgisi silindi:');
    console.log(removedContact);
  } catch (error) {
    console.error('Hata:', error);
  }
};

removeLastContact();
