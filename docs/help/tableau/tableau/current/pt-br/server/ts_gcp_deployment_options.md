---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b24ad7afadd4d8abce1716648e6aed34a273132e179be9b4b19581b0a00a1ec4
title: Tableau Server nas opções de implantação da Google Cloud Platform
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/ts_gcp_deployment_options.md
canonical_url: https://help.tableau.com/current/server/pt-br/ts_gcp_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 969af616e2a063629e049c4fea9ca29b00e4db4cdbba2b456102d0f953963f18
description: As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado
---
[Pular para o conteúdo principal](#main-content)

# Tableau Server nas opções de implantação da Google Cloud Platform

## Este é um conteúdo arquivado

As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado.

Para obter o conteúdo de implantação mais recente do Tableau Server, consulte a seção [Implantar](https://help.tableau.com/current/server/pt-br/install.htm) da ajuda do Tableau Server.

Para os clientes que têm acesso, recomendamos Tableau Cloud. Para obter mais detalhes, consulte:

- [Guia de migração manual do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm)
- [Avaliação do Tableau Cloud para administrador](https://help.tableau.com/current/server-linux/pt-br/install.htm)
- [Tableau Cloud: Introdução ao administrador](https://www.tableau.com/pt-br/learn/get-started/online-admin)

## Introdução

Você pode implantar o Tableau Server em uma máquina virtual (VM) do Google Compute Engine (GCE). Uma implantação do Tableau Server no GCE suporta o seguinte:

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">Autoimplantação da VM do Google Compute Engine</th></tr><tr><td>Pronto para produção</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td></tr><tr><td>Atualizar o Tableau sem substituir a VM</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td></tr><tr><td>Instalar no Linux</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td></tr><tr><td>Instalar no Windows</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td></tr><tr><td>Escalabilidade vertical</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td></tr><tr><td>Escalabilidade horizontal (adicionar nós)</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td></tr><tr><td>Suporte do Active Directory</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td></tr><tr><td>Licença BYOL</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td></tr></tbody></table>

A opção de autoimplantação é descrita em mais detalhes abaixo:

- **Autoimplantação para uma VM do Google Compute Engine** – Fornece a maior flexibilidade e opções para personalizar o Tableau Server no ambiente.
    
    A autoimplantação do Tableau Server em uma VM do Google Compute Engine é recomendada para ambientes de desenvolvimento, teste e produção que começam simples, mas talvez precisem aumentar mais tarde.
    
    Para obter mais informações sobre autoimplantação, consulte [Autoimplantar um Tableau Server único na Google Cloud Platform](https://help.tableau.com/current/server/pt-br/ts_gcp_single_server.htm). Para obter mais informações sobre a implantação em um ambiente distribuído, consulte [Autoimplantar um Tableau Server na Google Cloud Platform de um ambiente distribuído](https://help.tableau.com/current/server/pt-br/ts_gcp_multiple_server.htm).

Para obter mais informações sobre as opções de licenciamento do Tableau Server, consulte [Visão geral do licenciamento](https://help.tableau.com/current/server/pt-br/license_server_overview.htm).