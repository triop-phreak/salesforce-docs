---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 48cbff202577d97c946b6c8a4c015631c5374a0501b5baa0affb718fc735d0a5
title: Selecionar um tipo e um tamanho de instância AWS
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/ts_aws_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/pt-br/ts_aws_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b755ec2660c07b5b8f57b9b70c4a6d885b8cd48bfaee44649d5f7fb346a025d5
description: As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado
---
[Pular para o conteúdo principal](#main-content)

# Selecionar um tipo e um tamanho de instância AWS

## Este é um conteúdo arquivado

As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado.

Para obter o conteúdo de implantação mais recente do Tableau Server, consulte a seção [Implantar](https://help.tableau.com/current/server/pt-br/install.htm) da ajuda do Tableau Server.

Para os clientes que têm acesso, recomendamos Tableau Cloud. Para obter mais detalhes, consulte:

- [Guia de migração manual do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm)
- [Avaliação do Tableau Cloud para administrador](https://help.tableau.com/current/server-linux/pt-br/install.htm)
- [Tableau Cloud: Introdução ao administrador](https://www.tableau.com/pt-br/learn/get-started/online-admin)

## Introdução

Escolher a instância certa para sua carga de trabalho é um fator importante para uma implantação bem sucedida do Tableau Server. Você pode escolher entre uma ampla variedade de tipos de instâncias do Amazon EC2. Para obter uma lista completa de todos os tipos e tamanhos de instâncias disponíveis, consulte [Tipos de instância do Amazon EC2](https://aws.amazon.com/ec2/instance-types/) no site da AWS.

No mínimo, um Tableau Server de 64 bits exige uma CPU de 4 núcleos (o equivalente a 8 vCPUs da AWS) e 64 GB de memória RAM. No entanto, um total de 8 núcleos de CPU (16 vCPU da AWS) e 128 GB de RAM é altamente recomendado para uma instância de produção única do Amazon EC2.

Uma vCPU da AWS é um hiper processamento único de um núcleo Intel Xeon de dois encadeamentos para instâncias M5, M4, C5, C4, R4 e R4. Uma forma simples de pensar sobre isso é que uma VCPU da AWS é igual à metade de um núcleo físico. Portanto, ao escolher um tamanho de instância do Amazon EC2, você deve duplicar o número de núcleos comprados ou que deseja implantar. Exemplo: você comprou uma licença de 8 núcleos para o Tableau Server (ou precisa oferecer suporte suficiente para usuários ativos, onde são necessários 8 núcleos). Você deve escolher um tipo de instância do Amazon EC2 com 16 vCPUs. Para mais informações sobre quantas vCPUs são iguais a um núcleo físico, consulte [Núcleos físicos por Amazon EC2 e Tipo de instância do BD RDS](https://aws.amazon.com/ec2/physicalcores/) no site do AWS.

O sistema operacional Windows reconhecerá esses 16 vCPU como 8 núcleos, portanto, não há impacto de licenciamento negativo.

## Tipos e tamanhos típicos de instâncias para ambientes de desenvolvimento, teste e produção

- C5.4xlarge (adequado apenas para ambientes de desenvolvimento)
- m5.4xlarge (adequado apenas para ambientes de desenvolvimento ou teste)
- r5.4xlarge (adequado para ambientes de desenvolvimento, teste ou produção)

**Observação:** a instalação do Tableau Server em instâncias Amazon EC2 T2 não é suportada.

Para obter uma comparação de desempenho de vários tipos de instância do Amazon EC2 que foram testados com o Tableau Server, consulte [Tableau na velocidade de EC2](https://www.tableau.com/pt-br/learn/whitepapers/tableau-speed-of-aws-ec2).

### Especificações recomendadas para uma única instância de produção

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>Componente/recurso</th><th colspan="10">Amazon Web Services</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16+ vCPU</p></td></tr><tr><td><p>Sistema operacional</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Observação:</strong>&nbsp;o Windows Server 2022 <em>não </em>é aceito em versões anteriores a 2023.3.1. A partir de abril de 2023, os instaladores de todas as versões do Tableau Server no Windows anteriores a 2023.3.1 bloquearão a instalação no Windows 2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>Memória</p></td><td colspan="10"><p>Mais de 128 GB de RAM (4 GB de RAM por vCPU)</p></td></tr><tr><td><p>Armazenamento</p></td><td colspan="10"><p>Dois volumes:</p><p>Volume de 30 a 50 GiB para o sistema operacional</p><p>Volume de 100 GiB ou maior para o Tableau Server</p></td></tr><tr><td><p>Tipo de armazenamento</p></td><td colspan="10"><p>EBS recomendado (SSD (gp2) ou IOPS provisionado)</p></td></tr><tr><td><p>Latência do disco</p></td><td colspan="10"><p>Menor ou igual a 20ms, conforme medido pela <b>Média</b>.<b> </b>Contador de desempenho do <b>disco de transferência/s</b> no Windows.</p></td></tr></tbody></table>