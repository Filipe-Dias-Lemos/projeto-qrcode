import permittedCharacters from './utils/permitted-characters.js';


async function handle(err, result) {
  let characters = await permittedCharacters();
  let password = '';
  const passwordLength = process.env.PASSWORD_LENGTH;

  

  for(let i = 0; i < passwordLength; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    password += characters[randomIndex];
  }

  return password;
}

export default handle;