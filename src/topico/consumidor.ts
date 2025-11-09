import { conectar, TOPICO } from '../messageBroker.js';

async function main() {
  const canal = await conectar();
  await canal.assertExchange(TOPICO, 'topic', { durable: false });
  const fila = await canal.assertQueue('', { exclusive: true });

  await canal.bindQueue(fila.queue, TOPICO, '#'); // aceita qualquer chave

  console.log(`Escutando eventos no tópico '${TOPICO}'...`);

  await canal.consume(fila.queue, msg => {
    if (msg) {
      console.log(`Mensagem recebida: ${msg.content.toString()}\n`);
    }
  }, { noAck: true }); // não envia verificação, simplesmente recebe
}

main();