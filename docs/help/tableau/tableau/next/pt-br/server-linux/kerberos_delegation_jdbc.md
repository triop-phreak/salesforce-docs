---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06458abb4a0edff2b44c167d3595e818bc5ea6bc74f85c422a184ed45ae220e2
title: Ativar delegação do Kerberos para conectores JDBC
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/kerberos_delegation_jdbc.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/kerberos_delegation_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0feee9d453723f38a6eb831cde747055ad00261000277f779473df817002165
description: Enable Kerberos delegation for JDBC connectors in Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Ativar delegação do Kerberos para conectores JDBC

A partir da versão 2020.2, o Tableau Server é compatível com a delegação do Kerberos para conectores JDBC.

A delegação do Kerberos permite que o Tableau Server use as credenciais do Kerberos do visualizador de uma pasta de trabalho ou exibição para executar uma consulta a pedido do visualizador. Essa opção é útil nas seguintes situações:

- É preciso saber quem está acessando os dados (o nome do visualizador será exibido nos logs de acesso da fonte de dados).
- Sua fonte de dados apresenta segurança em nível de linha, na qual usuários diferentes têm acesso a linhas diferentes.

## Fontes de dados compatíveis

O Tableau é compatível com a autenticação RunAs do JDBC Kerberos com as seguintes fontes de dados:

- Oracle
- PostgreSQL

Os conectores nativo e JDBC usam a mesma configuração do Tableau Server no Linux. Consulte [Habilitar a Delegação do Kerberos](https://help.tableau.com/v0.0/server-linux/pt-br/kerberos_delegation.htm).