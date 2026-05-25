import { Command } from 'commander';
import { generateQRCode } from './qr';

const program = new Command();

program
  .name('qr-cli')
  .description('Генератор QR-кодов для терминала')
  .version('1.0.0');

program
  .command('generate [text]')
  .option('--size <number>')
  .action(async (text, options) => {
    if (!text) {
      console.error('Ошибка: Укажите текст или ссылку.');
      process.exit(1);
    }

    try {
      const size = options.size ? parseInt(options.size, 10) : undefined;
      const qrArt = await generateQRCode(text, size);
      console.log(qrArt);
    } catch (error) {
      if (error instanceof Error) {
        console.error('Ошибка при генерации QR-кода:', error.message);
      }
      process.exit(1);
    }
  });

program.parse(process.argv);