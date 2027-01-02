---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6b87e284a41c2d8d959135272c8576b08feea0bc4876dfe48a1cd9ec0b78a60c
title: Migrar do Tableau Bridge para a conexão privada de saída
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/online/private_connect_migrate_from_bridge.md
canonical_url: https://help.tableau.com/v0.0/online/pt-br/private_connect_migrate_from_bridge.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b5e89ea0e857d30cdd19126b3a9950589df62d633a7590db44951de2d7d0351c
description: Migrate a data source or workbook from Tableau Bridge to Private Connect.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Migrar do Tableau Bridge para a conexão privada de saída

O Tableau Bridge, o Data Connect e a Conexão privada atendem aos requisitos de segurança e rede comuns ao trabalhar com o Tableau Cloud e os dados privados. Em alguns casos, a Conexão privada oferece uma solução de manutenção mais simples e inferior ao Tableau Bridge ou Data Connect, e talvez você queira atualizar uma pasta de trabalho ou fonte de dados para que ela use a Conexão privada em vez do Tableau Bridge ou Data Connect. Você pode atualizar uma pasta de trabalho ou fonte de dados para usar a Conexão privada alterando o nome do servidor da conexão (e a porta, se necessário).

## Atualizar uma fonte de dados ou pasta de trabalho para usar uma conexão privada

### Pré-requisitos

Será necessário saber o seguinte:

- O endereço de conexão para a conexão privada. O administrador do site e o administrador da nuvem têm acesso ao endereço de conexão.
- O número da porta do banco de dados, se diferente do atual. O número da porta depende da configuração do serviço de endpoint na AWS, e a pessoa que o configurou (ou interagiu com a parte que o configurou) deve saber se um número de porta diferente é necessário. O administrador de site e o administrador de nuvem também devem saber.

### Atualizar as informações de conexão

1. Na navegação à esquerda, selecione Explorar.
2. Acesse a fonte de dados ou pasta de trabalho publicada.
3. Se for uma fonte de dados, acesse a guia Conexões. Se for uma pasta de trabalho, acesse a guia Fontes de dados.
4. Selecione o menu Ações (...) para a conexão ou fonte de dados e selecione Editar conexão.
5. Altere o Nome do servidor para o Endereço de conexão da conexão privada.
6. Altere a Porta do servidor para a nova porta (se for necessária uma alteração).
7. Altere o Tipo de rede para o Tableau Cloud.
8. Selecione Salvar.

### Considerações sobre ativos com atualizações de extração agendadas

- Alterar o Tipo de rede da Rede privada para o Tableau Cloud não altera o tipo de rede usado pelas agendas de atualização de extração existentes. Se você alterar o tipo de rede de um ativo que tenha uma agenda de atualização de extração existente associada a ele, deverá criar uma nova agenda de atualização de extração.
- As atualizações de extração por meio de conexões privadas contam como [atualizações simultâneas](https://help.tableau.com/v0.0/online/pt-br/to_site_capacity.htm#site-extract-refresh-capacity), enquanto algumas atualizações de extração usando o Tableau Bridge não contam.