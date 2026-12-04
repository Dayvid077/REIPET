# Etapa 2 — Banco Google Planilhas

Esta pasta contém a primeira estrutura do banco de dados da REI PET HOME.

## O que esta etapa prepara
- Uma planilha central no Google Drive da loja.
- Abas separadas para produtos, lotes de estoque, vendas, itens de venda, despesas, compras, caixa, usuários e auditoria.
- Colunas para registrar custo histórico por lote e permitir FIFO na próxima etapa.
- Fuso horário configurado para Recife e moeda BRL.

## Como criar o banco
1. Entre na conta Google que será dona dos dados.
2. Acesse https://script.google.com/ e crie um **Novo projeto**.
3. No editor, abra o arquivo `Code.gs`, apague o conteúdo inicial e cole o conteúdo de `backend/Code.gs` deste repositório.
4. Salve o projeto com o nome **REI PET HOME — Backend**.
5. No seletor de funções, escolha `initializeReiPet` e clique em **Executar**.
6. O Google pedirá autorização para criar e editar uma planilha no seu Drive. Confira que está usando a conta correta e autorize.
7. Ao terminar, abra o registro de execução. A função retorna o link da planilha criada. Ela também ficará no seu Google Drive com o nome **REI PET HOME — Banco de Dados**.

## Segurança — importante
- Não publique nem compartilhe a planilha como “qualquer pessoa com o link”.
- Não coloque vendas, custos, senhas, tokens ou dados reais no repositório GitHub.
- Nesta etapa, o script apenas cria a estrutura; ainda não existe API publicada nem sincronização com o aplicativo.
- Não implante o Web App como público. A autenticação e as permissões por funcionário serão implementadas e testadas antes de conectar dados reais.
- Para acesso de funcionários, não compartilhe a planilha diretamente com eles. O modelo de acesso será definido na etapa de autenticação.

## Próxima etapa
Implementar a camada segura de autenticação e operações do aplicativo, conectando o frontend ao banco sem expor a planilha nem credenciais.
