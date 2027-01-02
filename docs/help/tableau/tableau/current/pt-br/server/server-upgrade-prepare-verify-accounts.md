---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 50c6d3fab4bc1f53399ed9c457716ec2715220f510ef367017ae6b4fa339d6ad
title: Atualização do servidor - Verificar contas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/current/server/pt-br/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9833d938a623ed3136b5d1b1154906135008aaf5ec6011275187928fd70120e0
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[Pular para o conteúdo principal](#main-content)

# Atualização do servidor - Verificar contas

Antes de atualizar o Tableau Server, verifique se você tem senhas nas duas contas:

- Uma conta membro do grupo de administradores locais: a conta usada para instalar o Tableau Server deve ser membro do grupo de administradores locais.
- Conta de serviço Run As: se sua organização usar o Active Directory como repositório de identidades e/ou se você tiver configurado o Tableau Server para se conectar a fontes de dados no Active Directory, mantenha as credenciais da conta de serviço Run As em mãos à medida que executa a atualização.

A configuração do Tableau Server não modificará as permissões de diretório existentes durante o processo de atualização. Mas é uma prática recomendada verificar as configurações de permissão não padrão antes de executar a configuração:

- Se tiver instalado o Tableau Server em uma unidade não padrão (o padrão é normalmente `C:\Program Files`), verifique se as permissões da conta de serviço Run As estão em conformidade com as permissões necessárias especificadas em [Instalando em um local não padrão](https://help.tableau.com/current/server/pt-br/runas_confirm_read_ex.htm#Installi).
- Além disso, se tiver permissões de escopo no computador que executa o Tableau Server, verifique se elas permissões estão em conformidade com as permissões de diretório necessárias especificadas em [Contas e permissões do Windows](https://help.tableau.com/current/server/pt-br/security_windows_accounts_perms.htm).

Prossiga para [Atualização do Server - Backup do Tableau Server](https://help.tableau.com/current/server/pt-br/server-upgrade-prepare-backup.htm).