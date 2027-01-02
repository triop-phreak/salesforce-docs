---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d9be756899af190d4a9fde34e8b6527d82bd48db45ab3d15fad5454a1257302d
title: Listar e compartilhar conexões privadas de saída
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/private_connect_list_share.md
canonical_url: https://help.tableau.com/current/online/pt-br/private_connect_list_share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d72567cb5420439fc33625c1734b1b591de55002fd6842d845075265fc1c1430
description: List and share private connections with creators in Tableau Cloud.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Listar e compartilhar conexões privadas de saída

## Administrador de nuvem

Como administrador de nuvem, veja todas as conexões privadas usando a guia Conexão privada nas Configurações do Tableau Cloud Manager (TCM):

- Faça login no Tableau Cloud Manager (TCM).
- Vá até Configurações.
- Selecione a guia Conexão privada.

![Tabela de conexões privadas do administrador de uma nuvem](/tableau/current/pt-br/online/pt-br/Img/private_connect_cloud_admin_private_connection_table.png)

A lista de conexões privadas em Configurações TCM inclui todas as conexões privadas, independentemente do estado ou atribuição de site.

Se você não conseguir ver a guia Conexão privada, fale com o gerente da conta do Tableau e confirme se está usando o Tableau Cloud com uma edição de licença Enterprise ou Tableau+ e tem pelo menos uma licença de complemento de endpoint da Conexão privada.

## Administrador de site

Como administrador de site, consulte Conexões privadas utilizáveis usando a guia Conexão privada nas Configurações do site:

1. Faça logon no site do Tableau Cloud.
2. Vá até Configurações.
3. Selecione a guia Conexão privada.

![Tabela de conexões privadas de um administrador de site](/tableau/current/pt-br/online/pt-br/Img/private_connect_site_admin_private_connection_table.png)

Se você não conseguir ver a guia Conexão privada, ou se a lista de conexões privadas parecer imprecisa ou incompleta, fale com seu administrador de nuvem.

## Compartilhar uma Conexão privada com criadores

Os criadores precisam do endereço da Conexão privada para se conectarem aos dados AWS hospedados. Os administradores de nuvem e administradores de site obtêm o Endereço de conexão da tabela de conexões privadas e o fornecem aos criadores ou ao grupo que os suporta. O endereço completo é muitas vezes truncado devido ao comprimento, e o método mais fácil de copiar o endereço de conexão é usar o menu Ações (...):

1. Encontre a conexão privada na lista de conexões privadas.
2. Selecione Copiar endereço de conexão no menu Ações (...) para copiar o Endereço de conexão completo para a área de transferência.
3. Compartilhe o endereço de conexão com os Creators.
    
    **Nota:** compartilhe o endereço de conexão como fornecido. Não adicione `https://` ou quaisquer outros elementos ao endereço.

Nas caixas de diálogo de conexão da pasta de trabalho e da fonte de dados, os criadores inserem o Endereço de conexão da conexão privada como qualquer outro nome de servidor. Os Creators preenchem os outros campos de diálogo de conexão (por exemplo, porta, nome do banco de dados ou autenticação) da mesma forma que a versão normal e não privada da conexão.