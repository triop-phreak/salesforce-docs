---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d3fbbcea1d52520a47b33f3801bc030bcbc4a4475610d4bd2207385748d243c3
title: Pré-requisitos
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/ts_azure_prerequisites.md
canonical_url: https://help.tableau.com/current/server/pt-br/ts_azure_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aa94e27344e793400ad2ef0390a045911424594c2d9e6e5027df55e41f2701bb
description: As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado
---
[Pular para o conteúdo principal](#main-content)

# Pré-requisitos

## Este é um conteúdo arquivado

As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado.

Para obter o conteúdo de implantação mais recente do Tableau Server, consulte a seção [Implantar](https://help.tableau.com/current/server/pt-br/install.htm) da ajuda do Tableau Server.

Para os clientes que têm acesso, recomendamos Tableau Cloud. Para obter mais detalhes, consulte:

- [Guia de migração manual do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm)
- [Avaliação do Tableau Cloud para administrador](https://help.tableau.com/current/server-linux/pt-br/install.htm)
- [Tableau Cloud: Introdução ao administrador](https://www.tableau.com/pt-br/learn/get-started/online-admin)

## Introdução

Antes de implantar o Tableau Server no Microsoft Azure, você deve ter o seguinte:

- Uma assinatura do Microsoft Azure. Se ainda não tiver uma assinatura, você poderá se registrar para uma avaliação gratuita no site [Avaliação gratuita do Microsoft Azure](https://azure.microsoft.com/en-us/pricing/free-trial/).
- Uma licença do Tableau Server.
    
    - Para uma implantação autônoma do Tableau Server, você deve [entrar em contato com vendas](https://www.tableau.com/pt-br/about/contact#contact_sales) para obter uma chave do produto.
    - Para uma implantação baseada em cluster, é necessário ter uma licença baseada no usuário (que cobre todos os usuários autorizados do Tableau Server), uma licença baseada em núcleo (com um mínimo de 16 núcleos) ou uma licença por assinatura do Tableau Server. Para obter uma chave do produto, [entre em contato com o departamento de vendas](https://www.tableau.com/pt-br/about/contact#contact_sales).
    
    Para obter mais informações sobre as opções de licenciamento do Tableau Server, consulte [Visão geral do licenciamento](https://help.tableau.com/current/server/pt-br/license_server_overview.htm).
- Microsoft Remote Desktop instalado no computador. Você usa o Remote Desktop para fazer logon na VM que hospeda o Tableau Server. O Remote Desktop está pré-instalado nos sistemas operacionais baseados no Windows. Se usar um Mac, você poderá instalar o Remote Desktop como um cliente no [Centro de Download da Microsoft](https://www.microsoft.com/en-us/p/microsoft-remote-desktop/9wzdncrfj3ps?activetab=pivot:overviewtab). Caso esteja se conectando de um computador com o Linux, você poderá usar [rdesktop](http://www.rdesktop.org/) para se conectar à VM do Azure com o Microsoft Windows em execução. Para obter mais informações, consulte [Como se conectar e fazer logon em uma máquina virtual do Azure executando o Windows](https://docs.microsoft.com/pt-br/azure/virtual-machines/windows/connect-logon) no site do Microsoft Azure.
- Instalador do Tableau Server. Você pode baixar o instalador na página [Download da versão de avaliação do Tableau Server](http://www.tableau.com/pt-br/products/server/download).