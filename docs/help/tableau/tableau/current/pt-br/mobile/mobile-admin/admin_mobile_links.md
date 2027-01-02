---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 959cb82d94e48c22e5318aebb3d14d8f42cb4e2c0fef02f1e9f4bfe97157e9bc
title: Controlar a vinculação profunda para o Tableau Mobile
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/mobile/mobile-admin/admin_mobile_links.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/pt-br/admin_mobile_links.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ef3f9ecde1b38c34739257efa2d561bbe800010a3e0a8196fd720d0fa2931b59
description: Links para exibições e métricas abrem no Tableau Mobile, se a vinculação profunda estiver ativada
---
[Pular para o conteúdo principal](#main-content)

# Controlar a vinculação profunda para o Tableau Mobile

Links para exibições e métricas abrem no Tableau Mobile, se a vinculação profunda estiver ativada. Quando os usuários selecionam links para esses tipos de conteúdo, os links são abertos diretamente no aplicativo ou em um navegador da Web e redirecionam automaticamente para o aplicativo.

Observe que, embora os links para exibições (os painéis ou planilhas individuais em uma pasta de trabalho) sejam abertos no Tableau Mobile, os links para pastas de trabalho ou projetos inteiros não são abertos no aplicativo. Para obter uma visão geral dos tipos de conteúdo no Tableau, consulte [Fazer um tour no site do Tableau](https://help.tableau.com/current/pro/desktop/pt-br/navigating.htm).

## Desativar a vinculação profunda com o Tableau Mobile

Por padrão, a vinculação profunda fica desativada. Se você desativar a vinculação profunda, os links serão abertos em um navegador da Web em vez do Tableau Mobile.

Para desativar a vinculação profunda, insira o seguinte na interface de linha de comando do Tableau Services Manager:

`tsm configuration set -k mobile.deep_linking.on_prem.enabled -v false`

Para obter mais informações, consulte [Opções do TSM configuration set](https://help.tableau.com/current/server/pt-br/cli_configuration-set_tsm.htm#mobile_link).

## Diferenças no comportamento da vinculação profunda

Quando um usuário tenta abrir um link para uma exibição ou métrica no Tableau Mobile, o comportamento depende:

- Da versão do Tableau vinculada
- Do tipo de dispositivo móvel usado
- A origem do link:

- Copiado da barra de endereços do navegador  
    ou
- Gerado por assinaturas, alertas ou pela caixa de diálogo de compartilhamento. Para obter mais informações sobre esses recursos, consulte [Criar uma assinatura para uma exibição ou pasta de trabalho](https://help.tableau.com/current/pro/desktop/pt-br/subscribe_user.htm), [Enviar alertas acionados por dados](https://help.tableau.com/current/pro/desktop/pt-br/data_alerts.htm) ou [Compartilhar conteúdo da Web](https://help.tableau.com/current/pro/desktop/pt-br/shareworkbooks.htm).

**Observação:**links para conteúdos que não sejam exibições e métricas abrem no navegador, não no Tableau Mobile.

<table class="table--plain"><thead><tr><th>Versão do Tableau</th><th>Dispositivo</th><th>Comportamento</th></tr></thead><tbody><tr><td rowspan="2">Tableau Cloud</td><td>Android</td><td>Links para exibições enviados por assinaturas ou alertas, ou links copiados ou enviados da caixa de diálogo de compartilhamento, são abertos diretamente no aplicativo.<p>Links para exibições copiadas da barra de endereços abrem no navegador e redirecionam para o aplicativo.</p><p>Links para métricas de qualquer fonte abrem no aplicativo.</p></td></tr><tr><td>iOS</td><td>Links de assinaturas, alertas ou compartilhamento abrem diretamente no aplicativo.<p>Links copiados da barra de endereços abrem diretamente no aplicativo para iOS 13 e posteriores. Para iOS 12 ou anteriores, os links abrem no navegador e redirecionam para o aplicativo.</p></td></tr><tr><td>Tableau Server</td><td>Android e iOS</td><td>Links de assinaturas, alertas ou compartilhamento e links copiados da barra de endereços abrem no navegador e redirecionam para o aplicativo.</td></tr></tbody></table>