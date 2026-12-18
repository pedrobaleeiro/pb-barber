# PB Barber

Formatação de valores e horários em TypeScript

Uma reserva registrada à 1h UTC ainda pertence ao dia anterior em São Paulo. O teste verifica a data exibida e a apresentação de preços em reais.

## Como testar

Abra [format.ts](./format.ts) e compare com os [testes](./demo.test.mjs). Na pasta deste repositório, use Node.js 24 e execute `node --test demo.test.mjs`. Nenhuma instalação de pacotes é necessária.

Esta amostra contém apenas o módulo indicado e testes com dados fictícios. O aplicativo completo e as configurações de produção ficam fora deste repositório.
