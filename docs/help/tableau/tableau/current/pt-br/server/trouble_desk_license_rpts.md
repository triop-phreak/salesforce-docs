---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 262c30a9d2d7d961650d55409c7b18fb3ab3b31ebe1756ae22b9440118cbbf0a
title: Solucionar problemas do relatório de licença do Desktop
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/trouble_desk_license_rpts.md
canonical_url: https://help.tableau.com/current/server/pt-br/trouble_desk_license_rpts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 666f0ba6645f1fca5c80cbfdbe324dfb67a8e3787944ce298987d31e13b3daa4
description: Troubleshoot Desktop license reporting administrative views.
---
[Pular para o conteúdo principal](#main-content)

# Solucionar problemas do relatório de licença do Desktop

Quando instâncias do Tableau Server e do Tableau Desktop estão configuradas corretamente, as informações de utilização de licença do Tableau Desktop ficam disponíveis em duas exibições administrativas, [Tableau Desktop Uso da licença](https://help.tableau.com/current/server/pt-br/adminview_desktop_license_usage.htm) e [Tableau Desktop Vencimento da licença](https://help.tableau.com/current/server/pt-br/adminview_desktop_license_expiration.htm). Se você não consegue ver essas exibições, verifique os requisitos a seguir. Se você consegue ver as exibições, mas não há dados nelas, poderá solucionar o problema usando o tópico de Solução de problemas no Guia de implementação do Desktop: [solução de problemas do relatório de licenciamento](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_troubleshoot.htm#trouble). Para obter detalhes sobre como configurar o Tableau Desktop, consulte [Configurar o Tableau Desktop para relatórios de licenciamento](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_reporting_admin.htm) no guia de implantação do Tableau Desktop.

## As exibições administrativas não estão disponíveis

As exibições administrativas Relatório de licenciamento do Desktop estão disponíveis apenas para administradores do Tableau Server. Caso não veja links para as exibições Utilização de licença do Desktop e Expiração de licença do Desktop na página Status do servidor (selecione Gerenciar todos os sites no menu sites), verifique o seguinte:

- Você está conectado como um administrador do Tableau Server.
- Se estiver executando uma versão do Tableau Server 10.0 ou posterior e os usuários estiverem executando o Tableau Desktop versão 10.0 ou posterior. O Relatório de licenciamento do Desktop está disponível a partir da versão 10.0 do Tableau Server e do Tableau Desktop.
- O Relatório de licença do Desktop do Tableau Server está habilitado. (O recurso está desabilitado por padrão.) Para obter mais informações, consulte [Habilitar e configurar relatórios de licenciamento do Desktop](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_reporting_admin.htm#enable).