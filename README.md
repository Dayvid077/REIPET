# REI PET HOME

Aplicativo web responsivo para apoiar a gestão da REI PET.

## Publicação do aplicativo
1. Abra **Settings > Pages** no GitHub.
2. Em **Build and deployment**, escolha **Deploy from a branch**.
3. Selecione a branch `main` e a pasta `/(root)`, depois salve.
4. Aguarde a publicação e abra a URL exibida pelo GitHub Pages.

## O que a primeira versão faz
- Interface responsiva e navegação por módulos.
- Entrada demonstrativa como administrador ou funcionário (não é autenticação real).
- Cadastro e exclusão local de produtos.
- Registro de venda, com baixa da quantidade no estoque.
- Registro de despesas.
- Histórico de movimentações e painel resumido.
- Manifesto PWA e cache básico de arquivos.

## Etapa 2 — estrutura do banco
Foi adicionado `backend/Code.gs` para criar uma planilha central com abas de produtos, lotes, vendas, itens de venda, despesas, compras, caixa, usuários, configurações e auditoria.

**Esta estrutura ainda precisa ser criada na conta Google da loja.** Siga as instruções em [backend/README.md](backend/README.md). O script não publica uma API nem conecta o aplicativo nesta etapa.

## Limitações atuais
- O aplicativo publicado ainda salva dados apenas no navegador/dispositivo. Não há sincronização entre computadores ou celulares.
- O seletor de perfil é demonstrativo; não protege dados nem implementa usuários/senhas/permissões reais.
- Não usar ainda como controle financeiro/contábil oficial ou como fonte única do estoque.
- Ainda faltam integração segura com Google Planilhas, FIFO por lote, abertura/fechamento de caixa, taxas de cartão, cancelamentos auditáveis, descontos aprovados e relatórios completos.
- O cache offline guarda a interface; não garante sincronização de operações feitas sem internet.

## Próximas etapas
1. Criar o banco na conta Google da REI PET.
2. Implementar autenticação e permissões seguras antes de liberar operações compartilhadas.
3. Conectar vendas, produtos e despesas com sincronização idempotente.
4. Implementar compras, lotes FIFO, caixa diário, relatórios e backups.
5. Testar concorrência, restauração e trilha de auditoria.

## Segurança
Este repositório é público. Nunca incluir tokens, senhas, dados de clientes, vendas reais ou custos privados. Não compartilhar a planilha com “qualquer pessoa com o link”. O GitHub Pages hospeda apenas o frontend; credenciais e regras de acesso devem ficar no backend.
