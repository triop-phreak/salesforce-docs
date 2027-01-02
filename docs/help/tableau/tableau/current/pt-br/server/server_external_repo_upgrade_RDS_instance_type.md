---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d47ab1fd2f9b533357dd5e1a059d22228fbd6ad40cd53b7c7f3225b8e41fb537
title: Atualizar a Instância de RDS
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/server_external_repo_upgrade_RDS_instance_type.md
canonical_url: https://help.tableau.com/current/server/pt-br/server_external_repo_upgrade_RDS_instance_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e1abcddedfea374587633b573dbc6eabc99a2f3245b7031e5be6c2dbdb2cd390
description: Upgrade your AWS RDS instance hosting the Tableau Server repository.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Atualizar a Instância de RDS

Se você achar que a instância de RDS atual em uso para hospedar o repositório do Tableau gera problema no desempenho, é possível atualizar a instância de RDS para um tamanho maior. Este tópico descreve as etapas que você pode usar para atualizar a instância de RDS.

1. [Fazer backup dos dados do Tableau Server](https://help.tableau.com/current/server/pt-br/db_backup.htm).
2. Interrompa o Tableau Server:
    
    `tsm stop`
3. Após confirmar que o servidor foi desativado, entre no Console de gerenciamento AWS e abra o console do Amazon RDS em
    
    https://console.aws.amazon.com/rds/.
4. No painel de navegação, escolha **Banco de dados**,e escolha a instância do banco de dados que deseja modificar.
5. Selecione **Modificar**. A página Modificar instância do banco de dados é exibida.
6. Modifique a instância de RDS ao configurar a classe de instância do banco de dado como a desejada.
7. Selecione **Aplicar imediatamente** para garantir que as alterações sejam aplicadas imediatamente. Para informações mais detalhadas, consulte [Modificar uma instância do banco de dados ao executar o banco de dados PostgreSQL](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ModifyPostgreSQLInstance.html) no site da documentação AWS.
8. Monitore o status da instância de RDS no console do AWS. Pode demorar algum tempo, mas quando o status mostrar como Disponível, você poderá iniciar o Tableau Server e retomar as operações normais:
    
    `tsm start`

## Quem pode fazer isso

O administrador do Tableau Servidor que tenha acesso à conta RDS da Amazon pode executar todas as etapas necessárias para atualizar a instância do RDS da Amazon.