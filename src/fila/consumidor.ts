import { conectar, FILA } from '../messageBroker.js';

async function main() {
  const canal = await conectar();
  await canal.assertQueue(FILA);

  console.log(`Escutando mensagens na fila '${FILA}'...`);

  await canal.consume(FILA, msg => {
    if (msg) {
      console.log(`Mensagem recebida: ${msg.content.toString()}\n`);
      canal.ack(msg);
    }
  });
}

main();