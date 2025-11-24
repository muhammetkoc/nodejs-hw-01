import { createFakeContact } from '../utils/createFakeContact.js';
import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

const generateContacts = async (number) => {
  try {
    const existingContacts = await readContacts();
    const newContacts = [];

    for (let i = 0; i < number; i++) {
      newContacts.push(createFakeContact());
    }

    const allContacts = [...existingContacts, ...newContacts];
    await writeContacts(allContacts);

    console.log(`${number} yeni iletişim bilgisi eklendi. Toplam: ${allContacts.length}`);
  } catch (error) {
    console.error('Hata:', error);
  }
};

generateContacts(5);
