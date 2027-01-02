---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e18855d10b0b6613d2927cd900a7f72482a67a9c3adeb6f8115b0615ae92b9d6
title: Pré-requisitos
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/ts_azure_prerequisites.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/ts_azure_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3c830423caa2b114358c2d9132f1a9f93278a5b34134f8439d5b313c348f93f0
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
    
    Para obter mais informações sobre as opções de licenciamento do Tableau Server, consulte [Visão geral do licenciamento](https://help.tableau.com/v0.0/server/pt-br/license_server_overview.htm).
- Microsoft Remote Desktop instalado no computador. Você usa o Remote Desktop para fazer logon na VM que hospeda o Tableau Server. O Remote Desktop está pré-instalado nos sistemas operacionais baseados no Windows. Se usar um Mac, você poderá instalar o Remote Desktop como um cliente no [Centro de Download da Microsoft](https://www.microsoft.com/en-us/p/microsoft-remote-desktop/9wzdncrfj3ps?activetab=pivot:overviewtab). Caso esteja se conectando de um computador com o Linux, você poderá usar [rdesktop](http://www.rdesktop.org/) para se conectar à VM do Azure com o Microsoft Windows em execução. Para obter mais informações, consulte [Como se conectar e fazer logon em uma máquina virtual do Azure executando o Windows](https://docs.microsoft.com/pt-br/azure/virtual-machines/windows/connect-logon) no site do Microsoft Azure.
- Instalador do Tableau Server. Você pode baixar o instalador na página [Download da versão de avaliação do Tableau Server](http://www.tableau.com/pt-br/products/server/download).