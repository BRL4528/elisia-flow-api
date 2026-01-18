# Elisia Flow API (BullMQ Ready)

Esta é a API backend para o projeto Elisia Flow, construída conforme os requisitos do MVP.

## Tecnologias
- **Node.js / Express**: Servidor web.
- **BullMQ**: Gerenciamento de filas de execução de fluxos.
- **Redis**: Backend para o BullMQ.
- **TypeScript**: Tipagem estática para maior segurança.
- **Zod**: Validação de esquemas.

## Endpoints
- `POST /api/flows`: Cria um novo fluxo.
- `GET /api/flows`: Lista fluxos.
- `GET /api/flows/:flow_id`: Recupera um fluxo específico.
- `PUT /api/flows/:flow_id`: Atualiza um fluxo (gera nova versão).
- `DELETE /api/flows/:flow_id`: Deleta um fluxo.
- `PATCH /api/flows/:flow_id/activate`: Ativa/desativa o fluxo.
- `POST /api/flows/:flow_id/execute`: Enfileira a execução do fluxo no BullMQ.

## Como Rodar
1. Certifique-se de ter o Redis rodando.
2. Instale as dependências: `pnpm install`.
3. Configure o `.env`.
4. Inicie em modo desenvolvimento: `pnpm dev`.
