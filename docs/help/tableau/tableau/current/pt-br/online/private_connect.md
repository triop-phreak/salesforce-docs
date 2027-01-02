---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d9ea3893ff33c25dc3123490383512f254bcf0f3110f5536ab18ec4b34744ddb
title: Conexão privada
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/private_connect.md
canonical_url: https://help.tableau.com/current/online/pt-br/private_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a0f700129863d39b12a61b08317bc6784710a0702a9d97aea94f32c362b0841
description: Understand Private Connect for AWS, providing secure private connections to data.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Conexão privada

A conexão privada usa AWS PrivateLink para fornecer conexões seguras, privadas e dedicadas entre seus ambientes de rede e o Tableau Cloud. Ao rotear o tráfego totalmente para o espaço de endereço privado, seus dados nunca atravessam a Internet pública. Esse isolamento de rede ajuda a atender a políticas de segurança rígidas e regulamentos de conformidade, como GDPR, HIPAA e CCPA.

## Conexão privada de saída

A conexão privada de saída permite que os usuários se conectem com segurança no Tableau Cloud aos provedores de dados hospedados na nuvem. Ela restringe o tráfego de dados a redes privadas e pode simplificar a arquitetura, removendo a necessidade de outras ferramentas, como o Tableau Bridge. Uma vez estabelecidos, os criadores simplesmente usam um endereço de conexão especial exatamente como usariam uma conexão de banco de dados padrão.

Para obter mais informações, consulte [Conexão privada de saída](https://help.tableau.com/current/online/pt-br/private_connect_setup_overview.htm).

## Conexão privada de entrada

A conexão privada de entrada protege o tráfego que flui da rede da sua organização para o Tableau Cloud. Ele suporta interações padrão em uma conexão privada, incluindo acesso ao navegador da Web, publicação no Tableau Desktop, conexões do Tableau Bridge e chamadas de API. Isso isola completamente dados analíticos, sessões de usuário e páginas de logon da Web pública.

Para obter mais informações, consulte [Conexão privada de entrada](https://help.tableau.com/current/online/pt-br/private_connect_inbound.htm).

## Outros artigos nesta seção