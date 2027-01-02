---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2564b2cbd147331259a53ea6feed7f9d8575779cf8a7c17436aeef32c2c653b1
title: Solucionar problemas do Usuário Run As
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/runas_troubleshoot.md
canonical_url: https://help.tableau.com/current/server/pt-br/runas_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c9d6d4f909d536c02aab15c22b856554a22519e3dbb7c5e4b39f094cae1204aa
description: Troubleshoot Run As service account permission issues in Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Solucionar problemas do Usuário Run As

Conforme discutido no tópico [Conta de serviço Run As](https://help.tableau.com/current/server/pt-br/runas.htm), o Tableau Server precisa de acesso administrativo ao computador no qual ele está instalado. Portanto, quando você atualiza a conta de serviço Run, um processo em segundo plano configurará as permissões no computador do Tableau para a conta. No entanto, em alguns cenários de implantação completa, pode ser necessário verificar ou configurar manualmente as permissões de conta de serviço Run As no computador local do Tableau Server. Use essa seção para verificar como as permissões são configuradas nas máquinas que executam o Tableau Server em sua implantação. Esta seção também inclui procedimentos que descrevem como definir permissões e configurar políticas de segurança para a conta de serviço Run As.

## Outros artigos nesta seção