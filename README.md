# REI PET HOME

Aplicativo web responsivo para apoiar a gestão da REI PET.

## Como publicar
1. Abra **Settings > Pages** no GitHub.
2. Em **Build and deployment**, escolha **Deploy from a branch**.
3. Selecione a branch `main` e a pasta `/(root)`, depois salve.
4. Aguarde a publicação e abra a URL exibida pelo GitHub Pages.

## O que esta primeira versão faz
- Interface responsiva e navegação por módulos.
- Entrada demonstrativa como administrador ou funcionário (não é autenticação real).
- Cadastro e exclusão local de produtos.
- Registro de venda, com baixa da quantidade no estoque.
- Registro de despesas.
- Histórico de movimentações e painel resumido.
- Manifesto PWA e cache básico de arquivos.

## Limitações importantes
- Os dados ficam no armazenamento local do navegador/dispositivo. Não há sincronização entre computadores ou celulares, nem backup automático.
- O seletor de perfil é apenas demonstrativo; não protege dados nem implementa usuários/senhas/permissões reais.
- Não usar ainda como controle financeiro/contábil oficial ou como fonte única do estoque.
- Ainda não há Google Sheets/Apps Script, FIFO por lote, abertura/fechamento de caixa, taxas de cartão, cancelamentos auditáveis, descontos aprovados ou relatórios completos.
- Cache offline guarda a interface; não garante sincronização de operações feitas sem internet.

## Próximas etapas
1. Backend Google Apps Script e Google Sheets com autenticação e permissões reais.
2. Sincronização idempotente e cópias de segurança/exportação.
3. Compras e lotes FIFO, caixa diário e relatórios do proprietário.
4. Testes de concorrência, restauração e trilha de auditoria.

## Segurança
Este repositório é público. Nunca incluir tokens, senhas, dados de clientes, vendas reais ou custos privados. O GitHub Pages hospeda apenas o frontend; credenciais e regras de acesso devem ficar no backend.
