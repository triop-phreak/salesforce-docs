---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 118d7a671f7e641847b065d3c862498e1b2604da3078f864f190aa3a7682f5d2
title: Ativar a autenticação Kerberos Run As para conectores JDBC
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/kerberos_runas_jdbc.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/kerberos_runas_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d49b0c6e32cf14c250054c04d16910adfca352638571fcfda7d479d5ca1589a4
description: Enable Kerberos Run As authentication for JDBC connectors in Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Ativar a autenticação Kerberos Run As para conectores JDBC

A partir da versão 2020.2, o Tableau Server é compatível com a autenticação Kerberos para conectores SMTP.

O Tableau Server pode ser configurado para usar uma conta de serviço Kerberos para acessar um banco de dados. Nesse cenário, o Tableau Server se conecta aos bancos de dados com uma conta de serviço, também conhecida como “conta de serviço Run As”. Esse cenário é chamado de “autenticação Run As”.

Para usar a autenticação Run As no Tableau Server, você deve primeiro criar uma pasta de trabalho ou fonte de dados no Tableau Desktop que use autenticação integrada. Quando você publicar no Tableau Server, terá a opção de usar a autenticação Run As. Ao criar uma fonte de dados com a Criação na Web, a autenticação Run As é a operação padrão se você selecionar autenticação integrada.

## Fontes de dados compatíveis

O Tableau é compatível com a delegação JDBC Kerberos com as seguintes fontes de dados:

- Oracle
- PostgreSQL

Os conectores nativo e JDBC usam a mesma configuração do Tableau Server no Linux. Para configurar a autenticação Run As, consulte [Habilitar o acesso à conta de serviço do Kerberos](https://help.tableau.com/current/server-linux/pt-br/kerberos_runas_linux.htm).