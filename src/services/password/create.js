import handle from './handle.js';
import chalk from 'chalk';


async function createPassword(){
  console.log(chalk.green('password'));
  const password = await handle();
  console.log(chalk.blue('Generated Password:'), chalk.yellow(password));
}

export default createPassword;