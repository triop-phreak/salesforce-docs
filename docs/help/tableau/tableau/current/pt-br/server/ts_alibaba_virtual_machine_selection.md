---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 588ffde4a21ebb119f47a052fc9fd164a0901723a37d0324dce0dd0d2b0b4d2b
title: Selecionar um tipo e um tamanho de instância do ECS da Alibaba
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/ts_alibaba_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/pt-br/ts_alibaba_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4fc5a5163681b27c56bf3f8bba491810932f3068e1273e5e3206bc8dd4702fed
description: As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado
---
[Pular para o conteúdo principal](#main-content)

# Selecionar um tipo e um tamanho de instância do ECS da Alibaba

## Este é um conteúdo arquivado

As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado.

Para obter o conteúdo de implantação mais recente do Tableau Server, consulte a seção [Implantar](https://help.tableau.com/current/server/pt-br/install.htm) da ajuda do Tableau Server.

Para os clientes que têm acesso, recomendamos Tableau Cloud. Para obter mais detalhes, consulte:

- [Guia de migração manual do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm)
- [Avaliação do Tableau Cloud para administrador](https://help.tableau.com/current/server-linux/pt-br/install.htm)
- [Tableau Cloud: Introdução ao administrador](https://www.tableau.com/pt-br/learn/get-started/online-admin)

## Introdução

A nuvem Alibaba oferece muitos tipos de instâncias em vários tamanhos. Escolher a instância certa para sua carga de trabalho é um fator importante para uma implantação bem sucedida do Tableau Server. Você pode escolher de uma ampla variedade de instâncias. Para obter uma lista completa de todos os tipos e tamanhos de instâncias disponíveis, consulte [famílias de tipos de instância](https://www.alibabacloud.com/help/doc-detail/25378.htm) no site da Alibaba.

É importante selecionar uma instância que possa executar o Tableau Server. A instância deve atender às diretrizes de hardware (o mínimo de 8 núcleos e 128 GB de memória RAM).

No mínimo, um Tableau Server de 64 bits exige uma CPU de 2 núcleos (o equivalente a 4 vCPUs em uma instância de Elastic Compute Service (ECS) da Alibaba Cloud) e 64 GB de memória RAM. No entanto, um total de 8 núcleos de CPU (16 vCPUs da instância de ECS) e 128 GB de RAM são extremamente recomendados para uma única instância de ECS de produção.

O sistema operacional Windows reconhecerá esses 16 vCPUs como 8 núcleos, portanto, não há impacto negativo no licenciamento.

## Tipos e tamanhos típicos de instâncias para ambientes de desenvolvimento, teste e produção

- ecs.c5.4xlarge
- ecs.g5.4xlarge
- ecs.r5.4xlarge

**Observação:** alguns tipos de instância podem não estar disponíveis em todas as regiões.

## Especificações recomendadas para uma única instância de produção

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>Componente/recurso</th><th colspan="10">Alibaba Cloud</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16+ vCPU</p></td></tr><tr><td><p>Sistema operacional</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Observação:</strong>&nbsp;o Windows Server 2022 <em>não </em>é aceito em versões anteriores a 2023.3.1. A partir de abril de 2023, os instaladores de todas as versões do Tableau Server no Windows anteriores a 2023.3.1 bloquearão a instalação no Windows 2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>Memória</p></td><td colspan="10"><p>Mais de 128 GB de RAM (4 GB de RAM por vCPU)</p></td></tr><tr><td><p>Armazenamento</p></td><td colspan="10"><p>Dois volumes:</p><p>Volume de 30 a 50 GiB para o sistema operacional</p><p>Volume de 100 GiB ou maior para o Tableau Server</p></td></tr><tr><td><p>Tipo de armazenamento</p></td><td colspan="10"><p>Disco em nuvem SSD</p><p>Para obter mais informações sobre discos em nuvem SSD, consulte <a href="https://www.alibabacloud.com/help/doc-detail/25383.htm" target="_blank">Discos em nuvem e armazenamento em bloco compartilhado</a> no site da Alibaba.</p></td></tr><tr><td><p>Latência do disco</p></td><td colspan="10"><p>Menor ou igual a 20ms, conforme medido pela <b>Média</b>.<b> </b>Contador de desempenho do <b>disco de transferência/s</b> no Windows.</p><p>Para obter mais informações sobre latência de disco na Alibaba Cloud e seu relacionamento com IOPS, consulte <a href="https://www.alibabacloud.com/help/doc-detail/25382.htm" target="_blank">Parâmetros de armazenamento e teste de desempenho</a> no site da Alibaba.</p></td></tr></tbody></table>