---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 352efc2c55195792ab759accaf0a3222645a21b2813b213248db5c74ded646a2
title: Solucionar problemas de WDC
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/trouble_WDC_server.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/trouble_WDC_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8355d476a2f823dca5f561185fefc460c2f4c1ec322f6e7cc8dcb236c0c203f9
description: Troubleshoot Web Data Connector (WDC) problems on Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Solucionar problemas de WDC

Os conectores de dados da Web (WDCs) são páginas da Web para conectar-se a dados acessíveis por HTTP para fontes de dados que ainda não têm um conector no Tableau. Este tópico cobre problemas potenciais que você pode encontrar com os WDCs.

## A atualização da extração WDC falhou com o erro 'Processo de renderização encerrado - processo de renderização falhou (código de saída = -2147483645)'

Recomendamos que você use uma conta de serviço Run As que não esteja em nenhum grupo de administradores para o computador em que o Tableau Server está sendo executado. Essa é uma prática recomendada por motivos de segurança, mas também pode afetar os problemas de conexão com fontes de dados e WDCs. O problema específico com as falhas de atualização de extração de WDC é um tipo de problema de conexão que pode ocorrer se sua conta de serviço Run As for membro de um grupo Administradores no computador do Tableau Server. Para resolver esse problema, atualize a conta do serviço Run As para que ela não tenha privilégios de administrador no computador.

Para obter mais detalhes sobre este problema, consulte a [Base de dados de conhecimento do Tableau](https://kb.tableau.com/articles/Issue/wdc-extract-refresh-failed-with-error-render-process-terminated-render-process-crashed-exit-code-2147483645?lang=pt-br).

Para obter informações sobre as práticas recomendadas ao criar ou atualizar uma conta de serviço Run As, consulte [Criação da conta de serviço Run As](https://help.tableau.com/v0.0/server/pt-br/runas_acct.htm#best) .