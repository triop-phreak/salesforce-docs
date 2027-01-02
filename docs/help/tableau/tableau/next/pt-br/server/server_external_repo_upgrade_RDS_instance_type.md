---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f80f043be7beeb123aa99dc774603631efa50db7fcfaabfe9d0db5c6ad70b9f
title: Atualizar a Instância de RDS
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/server_external_repo_upgrade_RDS_instance_type.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/server_external_repo_upgrade_RDS_instance_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2a2d0108ae3a2dac71544c2e88a9ea29b5d45257c5b474c116cd2581169b6d05
description: Upgrade your AWS RDS instance hosting the Tableau Server repository.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Atualizar a Instância de RDS

Se você achar que a instância de RDS atual em uso para hospedar o repositório do Tableau gera problema no desempenho, é possível atualizar a instância de RDS para um tamanho maior. Este tópico descreve as etapas que você pode usar para atualizar a instância de RDS.

1. [Fazer backup dos dados do Tableau Server](https://help.tableau.com/v0.0/server/pt-br/db_backup.htm).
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