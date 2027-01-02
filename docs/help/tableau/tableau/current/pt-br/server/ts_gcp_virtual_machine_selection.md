---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f5b290efabc064ee0dafedc93b2df4a9363c3fef37564acf6e79a374ab12c073
title: Selecionar um tipo e tamanho da máquina virtual do Google Compute Engine
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/ts_gcp_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/pt-br/ts_gcp_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a55d5ba2336153572e43eb94dbeb06349c9d333627a0075dc4a6334fe23781cb
description: As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado
---
[Pular para o conteúdo principal](#main-content)

# Selecionar um tipo e tamanho da máquina virtual do Google Compute Engine

## Este é um conteúdo arquivado

As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado.

Para obter o conteúdo de implantação mais recente do Tableau Server, consulte a seção [Implantar](https://help.tableau.com/current/server/pt-br/install.htm) da ajuda do Tableau Server.

Para os clientes que têm acesso, recomendamos Tableau Cloud. Para obter mais detalhes, consulte:

- [Guia de migração manual do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm)
- [Avaliação do Tableau Cloud para administrador](https://help.tableau.com/current/server-linux/pt-br/install.htm)
- [Tableau Cloud: Introdução ao administrador](https://www.tableau.com/pt-br/learn/get-started/online-admin)

## Introdução

O Google Cloud Platform oferece muitos tipos de máquinas virtuais (VMs) do Google Compute Engine (GCE), em diversos tamanhos. Escolher a VM certa para sua carga de trabalho é um fator importante para uma implantação bem sucedida do Tableau Server. Você pode escolher de uma ampla variedade de VMs. Para obter uma lista completa de todos os tipos e tamanhos de VM disponíveis, consulte a página [Tipos de máquina](https://cloud.google.com/compute/docs/machine-types) no site do Google.

É importante selecionar uma VM que possa executar o Tableau Server. A VM deve atender às diretrizes de hardware (o mínimo de 8 núcleos e 128 GB de memória RAM).

No mínimo, um Tableau Server de 64 bits exige uma CPU de 4 núcleos (o equivalente a 8 vCPUs do Google Compute Engine) e 64 GB de memória RAM. No entanto, um total de 8 núcleos de CPU (16 vCPU do Google Compute Engine) e 128 GB de RAM é altamente recomendado para uma VM de produção única do Google Compute Engine.

O sistema operacional Windows reconhecerá esses 16 vCPU como 8 núcleos, portanto, não há impacto de licenciamento negativo.

## Tipos e tamanhos típicos de VM para ambientes de desenvolvimento, teste e produção

- n2-standard-16

## Especificações recomendadas para uma única instância de produção

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>Componente/recurso</th><th colspan="10">Google Cloud&nbsp;Platform</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16+ vCPU</p></td></tr><tr><td><p>Sistema operacional</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Observação:</strong>&nbsp;o Windows Server 2022 <em>não </em>é aceito em versões anteriores a 2023.3.1. A partir de abril de 2023, os instaladores de todas as versões do Tableau Server no Windows anteriores a 2023.3.1 bloquearão a instalação no Windows 2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>Memória</p></td><td colspan="10"><p>Mais de 128 GB de RAM (4 GB de RAM por vCPU)</p></td></tr><tr><td><p>Armazenamento</p></td><td colspan="10"><p>Dois volumes:</p><p>Volume de 30 a 50 GiB para o sistema operacional</p><p>Volume de 100 GiB ou maior para o Tableau Server</p></td></tr><tr><td><p>Tipo de armazenamento</p></td><td colspan="10"><p>Disco SSD persistente, 200GB++</p><p>Para obter mais informações sobre discos SSD persistentes, consulte <a href="https://cloud.google.com/compute/docs/disks/">Opções de armazenamento</a> no site do Google Cloud Platform.</p></td></tr><tr><td><p>Latência do disco</p></td><td colspan="10"><p>Menor ou igual a 20ms, conforme medido pela <b>Média</b>.<b> </b>Contador de desempenho do <b>disco de transferência/s</b> no Windows.</p></td></tr></tbody></table>