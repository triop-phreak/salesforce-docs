---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 44b097c924244f20c2ac2146f007a6e02e57d2c3a45285e4579023ff9fde0064
title: Pré-requisitos
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/ts_azure_prerequisites.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/ts_azure_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 17ef00971f94825e186920709ffa279810c75e668f028db94e728290b668e86f
description: As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado
---
[Pular para o conteúdo principal](#main-content)

# Pré-requisitos

## Este é um conteúdo arquivado

As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado.

Para obter o conteúdo de implantação mais recente do Tableau Server, consulte a seção [Implantar](https://help.tableau.com/current/server-linux/pt-br/install.htm) da ajuda do Tableau Server.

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
    
    Para obter mais informações sobre as opções de licenciamento do Tableau Server, consulte [Visão geral do licenciamento](https://help.tableau.com/v0.0/server-linux/pt-br/license_server_overview.htm).
- Um cliente SSH (Secure Shell) ou RDP (Remote Desktop Protocol) instalado no computador. Caso você esteja se conectando de um computador com o Microsoft Windows, será necessário instalar um cliente SSH, como [PuTTY](http://www.putty.org/), ou um cliente RDP (Remote Desktop Protocol), como [xrdp](http://www.xrdp.org/), para se conectar à VM do Azure com Linux. Para obter mais informações, consulte [Instalar e configurar o Remote Desktop para se conectar a uma Linux VM no Azure](https://docs.microsoft.com/en-us/azure/virtual-machines/linux/use-remote-desktop) no site do Microsoft Azure.
- Instalador do Tableau Server. Você pode baixar o instalador na página [Download da versão de avaliação do Tableau Server](http://www.tableau.com/pt-br/products/server/download).