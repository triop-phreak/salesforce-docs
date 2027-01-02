---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 00857ad44eb88a184f13f34fc007effa136c52ae0705be98242ab8929b385307
title: Solucionar problemas do Usuário Run As
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/runas_troubleshoot.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/runas_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e341f32c9f5a3896af9825bce9d18f232f8df62f6f367b0f6778c9c78016088c
description: Troubleshoot Run As service account permission issues in Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Solucionar problemas do Usuário Run As

Conforme discutido no tópico [Conta de serviço Run As](https://help.tableau.com/v0.0/server/pt-br/runas.htm), o Tableau Server precisa de acesso administrativo ao computador no qual ele está instalado. Portanto, quando você atualiza a conta de serviço Run, um processo em segundo plano configurará as permissões no computador do Tableau para a conta. No entanto, em alguns cenários de implantação completa, pode ser necessário verificar ou configurar manualmente as permissões de conta de serviço Run As no computador local do Tableau Server. Use essa seção para verificar como as permissões são configuradas nas máquinas que executam o Tableau Server em sua implantação. Esta seção também inclui procedimentos que descrevem como definir permissões e configurar políticas de segurança para a conta de serviço Run As.

## Outros artigos nesta seção