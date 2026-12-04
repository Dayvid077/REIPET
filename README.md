# REI PET HOME

Sistema de gestão da REI PET, desenvolvido de forma modular e priorizando ferramentas gratuitas.

## Estado atual

Este repositório inicia a base do projeto. A primeira entrega será um protótipo de interface; módulos financeiros, estoque, autenticação real e sincronização só serão considerados prontos após implementação e testes.

## Diretrizes

- Interface responsiva para computador e celular.
- Não armazenar senhas, tokens ou dados privados neste repositório público.
- Preços e custos históricos devem ser preservados; estoque e custo de venda seguirão FIFO.
- Vendas por quilo e por saco devem baixar a mesma quantidade em kg do estoque.
- Alterações futuras devem ser modulares, documentadas e versionadas.
- Priorizar serviços gratuitos e avisar antes de qualquer custo.

## Arquitetura planejada

Frontend web/PWA; Google Apps Script como API; Google Sheets como armazenamento inicial; IndexedDB para fila local/offline. A sincronização entre dispositivos e a segurança de acesso dependem do backend e ainda precisam ser implementadas e testadas.

## Segurança

Este repositório é público. Nunca incluir credenciais, tokens, dados de clientes, vendas reais ou informações financeiras privadas.