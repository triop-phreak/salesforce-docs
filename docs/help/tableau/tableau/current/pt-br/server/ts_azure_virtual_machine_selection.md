---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c58433af8e4f76f8901fcaec33c88de9a57cacc5d04e010baad072f1d858caed
title: Seleção de um tipo e um tamanho de máquina virtual do Microsoft Azure
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/ts_azure_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/pt-br/ts_azure_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5829499849406c4f5e8eefc8b62d222fad8ee1bc51d930424f89d2131b727009
description: As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado
---
[Pular para o conteúdo principal](#main-content)

# Seleção de um tipo e um tamanho de máquina virtual do Microsoft Azure

## Este é um conteúdo arquivado

As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado.

Para obter o conteúdo de implantação mais recente do Tableau Server, consulte a seção [Implantar](https://help.tableau.com/current/server/pt-br/install.htm) da ajuda do Tableau Server.

Para os clientes que têm acesso, recomendamos Tableau Cloud. Para obter mais detalhes, consulte:

- [Guia de migração manual do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm)
- [Avaliação do Tableau Cloud para administrador](https://help.tableau.com/current/server-linux/pt-br/install.htm)
- [Tableau Cloud: Introdução ao administrador](https://www.tableau.com/pt-br/learn/get-started/online-admin)

## Introdução

O Microsoft Azure oferece muitos tipos de imagens de VM de vários tamanhos. Escolher a imagem de VM certa para sua carga de trabalho é um fator importante para uma implantação bem-sucedida do Tableau Server. Você pode escolher entre uma ampla variedade de imagens de VM do Microsoft Azure. Para obter uma lista completa de todos os tipos e tamanhos de imagens de VM, consulte [Série de máquina virtual](https://azure.microsoft.com/pt-br/pricing/details/virtual-machines/series/) no site do Microsoft Azure.

É importante selecionar uma imagem que possa executar o Tableau Server. A imagem da VM deve atendar às [diretrizes de hardware](http://www.tableau.com/pt-br/products/techspecs#server) do Tableau Server (um mínimo de 8 núcleos e 128 GB de RAM). Recomendamos escolher uma instância que suporte o [armazenamento Premium](https://docs.microsoft.com/en-us/azure/storage/common/storage-premium-storage) do Azure.

Um Tableau Server de 64 bits exige, no mínimo, uma CPU de 4 núcleos (o equivalente a 8 vCPUs do Azure) e 64 GB de RAM. No entanto, um total de 8 núcleos de CPU (16 vCPUs do Azure) e 128 GB de RAM são altamente recomendados para uma única VM de produção do Microsoft Azure.

## Tipos e tamanhos típicos de VM para ambientes de desenvolvimento, teste e produção

- D Series – D13, D14, D16
- DS Series – DS13, DS14

**Observação:** recomendamos que você use as VMs série DS com Armazenamento Premium, o que é mais adequado para o banco de dados e outros aplicativos de alto desempenho. Normalmente, as instâncias D16s\_v3 ou DS13\_V2 são boas opções. Para fins de teste e de prova de conceito, uma máquina virtual com apenas quatro núcleos pode ser aceitável (como a DS13\_V2).

Use dois ou três discos em configuração RAID 0 para obter uma quantidade suficiente de operações de entrada/saída por segundo (IOPS) em um único volume para proporcionar alto rendimento de disco. Dois discos distribuídos como um único volume oferecem desempenho suficiente para um nó adicional que não hospede um repositório. Se estiver executando o Tableau Server em um único computador, use três drives distribuídos como um único volume (RAID 0) para proporcionar um melhor desempenho do disco, uma vez que mais operações de disco ocorrerão nesse computador.

## Especificações recomendadas para uma única instância de produção

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>Componente/recurso</th><th colspan="10">Microsoft Azure</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16 núcleos vCPU</p></td></tr><tr><td><p>Sistema operacional</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Observação:</strong>&nbsp;o Windows Server 2022 <em>não </em>é aceito em versões anteriores a 2023.3.1. A partir de abril de 2023, os instaladores de todas as versões do Tableau Server no Windows anteriores a 2023.3.1 bloquearão a instalação no Windows 2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>Memória</p></td><td colspan="10"><p>Mais de 128 GB de RAM (4 GB de RAM por vCPU)</p></td></tr><tr><td><p>Armazenamento</p></td><td colspan="10"><p>Dois volumes:</p><p>Volume de 30 a 50 GiB para o sistema operacional</p><p>Volume de 100 GiB ou maior para o Tableau Server</p></td></tr><tr><td><p>Tipo de armazenamento</p></td><td colspan="10"><p>Armazenamento Premium P20 (512 GB)++</p><p>Para obter mais informações, consulte <a href="https://docs.microsoft.com/en-us/azure/storage/common/storage-premium-storage" target="_blank">Armazenamento Premium de alto desempenho e discos gerenciados para VMs</a> no site do Microsoft Azure.</p></td></tr><tr><td><p>Latência do disco</p></td><td colspan="10"><p>Menor ou igual a 20ms, conforme medido pela <b>Média</b>.<b> </b>Contador de desempenho do <b>disco de transferência/s</b> no Windows.</p></td></tr></tbody></table>