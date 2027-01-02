---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 034c915adb4414e9871a549ab207f2b8cb41d94288e64cac8704a917b01856ee
title: Tableau Server nas opções de implantação da Alibaba Cloud
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/ts_alibaba_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/ts_alibaba_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cea9606aa65fa1948cfa155d139478257119d9151fe0e54be515d7a99b2b1626
description: As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado
---
[Pular para o conteúdo principal](#main-content)

# Tableau Server nas opções de implantação da Alibaba Cloud

## Este é um conteúdo arquivado

As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado.

Para obter o conteúdo de implantação mais recente do Tableau Server, consulte a seção [Implantar](https://help.tableau.com/current/server-linux/pt-br/install.htm) da ajuda do Tableau Server.

Para os clientes que têm acesso, recomendamos Tableau Cloud. Para obter mais detalhes, consulte:

- [Guia de migração manual do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm)
- [Avaliação do Tableau Cloud para administrador](https://help.tableau.com/current/server-linux/pt-br/install.htm)
- [Tableau Cloud: Introdução ao administrador](https://www.tableau.com/pt-br/learn/get-started/online-admin)

## Introdução

Você pode implantar o Tableau Server em uma instância do Elastic Compute Service (ECS) da Alibaba Cloud. Uma implantação do Tableau Server na Alibaba Cloud suporta o seguinte:

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">Autoimplantação do ECS da Alibaba Cloud</th></tr><tr><td>Pronto para produção</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td></tr><tr><td>Atualizar o Tableau sem substituir a instância</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td></tr><tr><td>Instalar no Linux</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td></tr><tr><td>Instalar no Windows</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td></tr><tr><td>Escalabilidade vertical</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td></tr><tr><td>Escalabilidade horizontal (adicionar nós)</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td></tr><tr><td>Suporte do Active Directory</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td></tr><tr><td>Licença BYOL</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td></tr></tbody></table>

A opção de autoimplantação é descrita em mais detalhes abaixo:

- **Autoimplantação de uma instância do Elastic Compute Service (ECS) da Alibaba Cloud** – Fornece a maior flexibilidade e opções para personalizar o Tableau Server no ambiente.
    
    A autoimplantação do Tableau Server em uma instância ECS é recomendada para ambientes de desenvolvimento, teste e produção que começam simples, mas talvez precisem ser escalonados mais tarde.
    
    Para obter mais informações sobre autoimplantação, consulte [Autoimplantar um Tableau Server único na Alibaba Cloud](https://help.tableau.com/current/server-linux/pt-br/ts_alibaba_single_server.htm). Para obter mais informações sobre a implantação em um ambiente distribuído, consulte [Autoimplantar um Tableau Server na Alibaba Cloud de um ambiente distribuído](https://help.tableau.com/current/server-linux/pt-br/ts_alibaba_multiple_server.htm).

Para obter mais informações sobre as opções de licenciamento do Tableau Server, consulte [Visão geral de licenciamento](https://help.tableau.com/current/server-linux/pt-br/license_server_overview.htm).