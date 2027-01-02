---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 125fd36811c004bac8b568e45d94840e30412925443e170ed10735a284f03d76
title: Resource Monitoring Tool Perguntas frequentes sobre a atualização
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/rmt-admin-upgrade-faqs.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/rmt-admin-upgrade-faqs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 488c341eed8a58a88b4ac534ae8b91dba661659646c354690ecc548dec19d5df
description: Frequently asked questions about upgrading the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Resource Monitoring Tool Perguntas frequentes sobre a atualização

Encontre respostas para perguntas frequentes durante a atualização.

## Posso executar os scripts sem privilégios de root/administrador?

Quando os scripts são executados automaticamente por meio do instalador, o instalador tem os privilégios necessários. Para fazer uma execução manual, você precisa de root (Linux) ou administrador (Windows) porque os scripts inspecionam o status do serviço, as permissões de arquivo e executam comandos como a conta de serviço RMT.

## E se eu não souber a senha do banco de dados?

Todas as verificações dependentes de PostgreSQL são ignoradas com **WARN.** O script ainda executa todas as outras verificações. Entre em contato com o suporte do Tableau para obter a senha.

## Como recuperar a senha para o usuário do banco de dados tabrmtdb?

Você pode recuperar as credenciais navegando até o diretório do RMT Server e executando o comando apropriado para seu sistema operacional:

**No Windows**:

`.\rmtadmin get db:username db:password`

**No Linux:**

`rmtadmin get db:username db:password`

## Posso executar a verificação de pré-atualização enquanto o RMT estiver em uso?

Sim. O script é somente leitura e seguro para ser executado em um sistema de produção a qualquer momento.

## O que acontece se a verificação pós-atualização encontrar falhas?

A verificação pós-atualização nunca bloqueia o instalador. As falhas são apontadas no relatório. Alguns (como “Corretor inacessível”) são temporários e se resolvem por conta própria.

## Os scripts são compatíveis com PostgreSQL/RabbitMQ externos?

Sim. O script de pós-atualização detecta automaticamente a configuração externa e ignora as verificações locais apropriadamente. As verificações de banco de dados do script de pré-atualização exigem `--db-password` independentemente de ele se conectar ao banco de dados RMT interno.

## Posso executar os scripts nas máquinas do RMT Server e do Agent?

Sim. Use `--component master` no RMT Server e `--component agent` nos Agents. Se não especificado, o script detecta automaticamente.

## O que significa InstallerContext no relatório?

Quando a verificação de pré-atualização é executada automaticamente durante uma atualização MSI Windows, a opção `-InstallerContext` é definida. Isso relaxa as verificações de serviço e porta, que podem relatar interrompido/desativado porque o instalador já interrompeu os serviços, para **WARN** e ignora o gate de processo perdido (#38a) para que o instalador possa gerenciar o próprio ciclo de vida do processo. Quando você executa o script manualmente, essas verificações usam sua gravidade normal.