Exemplo de um produtor / consumidor
===================================

Este projeto é baseado em código originalmente criado por Luis Fernando Planella Gonzalez, licenciado sob a Licença MIT.

Este projeto demonstra o uso de filas e tópicos com RabbitMQ utilizando TypeScript e amqplib. Ele inclui produtores e consumidores para ambos os padrões de comunicação, com execução direta via ts-node em ambiente ESModule.


# Requisitos

- [NodeJS v22.13.1](https://nodejs.org/)
- [NPM - versão compativel com Node.js 22](https://www.npmjs.com/)


# Iniciando o RabbitMQ localmente

📦 Instalação do RabbitMQ + Erlang (modo local)
1. Instalar Erlang
- Acesse: https://www.erlang.org/downloads
- Baixe e instale a versão compatível com seu sistema operacional
2. Instalar RabbitMQ
- Acesse: https://www.rabbitmq.com/download.html
- Instale o RabbitMQ Server
- Após a instalação, habilite o plugin de gerenciamento:
rabbitmq-plugins enable rabbitmq_management
- Inicie o serviço RabbitMQ:
rabbitmq-server


# Rodando

Instale as dependências:
npm install

Execute os scripts diretamente com ts-node:

Para observar o funcionamento da FILA execute:
Em um terminal:

> npm run fila:produtor 

E, ao mesmo tempo, em dois ou mais terminais:

> npm run fila:consumidor 


Para observar o funcionamento do TOPICO execute
Em um terminal:

> npm run topico:produtor 

E, ao mesmo tempo, em dois ou mais terminais:

> npm run topico:consumidor



