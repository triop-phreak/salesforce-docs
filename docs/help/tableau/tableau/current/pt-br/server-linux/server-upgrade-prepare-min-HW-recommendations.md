---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bae6ad4d5c56d55d353f8384ab43f35fd56024bef552f4bc369663ec9117ece7
title: Atualização do servidor - Recomendações mínimas de hardware
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server-upgrade-prepare-min-HW-recommendations.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server-upgrade-prepare-min-HW-recommendations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b74ef695437818ece42e05ab67b5602c5b0eb785e38353eb1e6f3f47b8cad32
description: Review minimum hardware recommendations before a Tableau Server upgrade.
---
[Pular para o conteúdo principal](#main-content)

# Atualização do servidor - Recomendações mínimas de hardware

Para uso em produção, o computador no qual você atualiza o Tableau Server deverá atender ou exceder as recomendações mínimas de hardware. Estas recomendações são gerais. As necessidades reais do sistema para as instalações do Tableau Server podem variar com base em muitos fatores, incluindo o número de usuários e o número e tamanho das extrações. Se o programa de instalação determinar que o seu computador não atende às recomendações a seguir, você receberá um aviso, mas poderá continuar com o processo de instalação. As recomendações mínimas listadas aqui são indicadas como orientação geral. No entanto, as recomendações para seu ambiente podem variar. Para obter mais informações, consulte a [Seção de recomendações de hardware](https://help.tableau.com/current/server/pt-br/server_baseline_config.htm#hardware-recommendations) do tópico [Configurações de linha de base recomendadas](https://help.tableau.com/current/server/pt-br/server_baseline_config.htm).

<table class="table--plain"><colgroup><col><col style="width: 214px;"><col><col><col></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Tipo de instalação</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Processador</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>CPU</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Espaço livre em disco</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3"><p>Nó único</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>64 bits (chipsets de x86_64)</li><li>Deve aceitar conjuntos de instruções SSE4.2 e POPCNT</li><li>Os processadores baseados em ARM não são suportados</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>8 núcleos (16 vCPUs), 2.0 GHz ou superior</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Versão 2022.3 e posteriores:</p><ul><li>128 GB</li></ul><p>Versão 2021.4.0 para versão 2022.1.x:</p><ul><li>64 GB</li></ul><p>Versão 2021.3.x e anteriores:</p><ul><li>32 GB</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>50 GB</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Se estiver adicionando o Tableau Prep Conductor à sua instalação do Tableau Server, recomendamos adicionar um segundo nó e dedicá-lo para a execução do Prep Conductor no Tableau Server. Esse nó deve ter um mínimo de quatro núcleos (8 vCPUs) e 16 GB de RAM.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Memória de troca recomendada:  A raiz quadrada da RAM do sistema ou 8 GB, o que for maior.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Implantações empresariais e de vários nós</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" colspan="4"><p colspan="4">Entre em contato com o Tableau para obter orientação técnica.</p><p>Os nós devem atender às recomendações mínimas de hardware ou excedê-las, exceto:</p><ul><li><p>Nós dedicados do Processador em segundo plano executando até duas instâncias nele, onde 4 núcleos podem ser aceitáveis.</p></li><li><p>Nó dedicado para o Tableau Prep Conductor: mínimo de quatro núcleos (8 vCPUs) e 16 GB de RAM.</p></li><li><p>Nó dedicado para Independent Gateway: mínimo de 2 núcleos (4 vCPUs), 8 GB de RAM e 100 GB de espaço livre em disco.</p></li></ul></td></tr></tbody></table>

**Importante:** o requisito de espaço em disco não pode ser verificado até que você inicialize o TSM. Se não tiver espaço suficiente, só saberá disso após a instalação do pacote do Tableau Server.

Espaço em disco de 50 GB disponível, com no mínimo 15 GB alocados para o diretório `/opt` e o restante alocado para o diretório `/var` para armazenamento de dados.

- O espaço livre em disco será calculado após a extração do programa de Instalação do Tableau Server. O programa de instalação usa cerca de 1 GB de espaço. Pode ser necessário alocar espaço em disco adicional dependendo de vários fatores, como estar usando extrações.
    
    Os bits principais do Tableau Server devem ser instalados no diretório com pelo menos 15 GB de espaço livre em disco. Se você tentar instalar o Tableau Server em um computador que não possua espaço o suficiente, o pacote do Tableau Server será instalado, mas será incapaz de continuar com a configuração. Por padrão, o local de instalação é o diretório `/opt`. É possível alterar o caminho da instalação do Tableau Server nas distribuições de RHE.
    
    Se planejar fazer uso extenso de extrações, então pode precisar alocar espaço em disco adicional. É possível especificar um diretório diferente para o armazenamento de dados (extração) durante a instalação.
- **Requisitos de espaço de armazenamento conectado à rede para armazenamento de arquivo externo:** se você estiver planejando configurar o [Tableau Server com armazenamento de arquivo externo](https://help.tableau.com/current/server-linux/pt-br/server_external_filestore_storage.htm), precisará estimar a quantidade de espaço de armazenamento para dedicar em seu armazenamento conectado à rede.
    
    Estimativa do tamanho do armazenamento: você deve levar em consideração a quantidade de armazenamento necessária para publicar e atualizar as extrações. Além disso, você também deve levar em consideração o tamanho do backup do repositório, a menos que escolha especificamente a opção de fazer o backup do repositório separadamente, conforme descrito no tópico [Opção 2: repositório de backup separadamente](https://help.tableau.com/current/server-linux/pt-br/server_external_filestore_storage_backup_restore.htm#backup-repository-separately)
    
    - Extrações:
        - Considere o número de extrações que será publicado no Tableau Server e o tamanho de cada extração. Teste as suas necessidades ao publicar várias extrações no Tableau Server e, em seguida, verifique o espaço em disco usado. Você pode usar essa quantidade de espaço em disco para ajudar a descobrir quantas extrações serão publicadas no Tableau Server no decorrer do tempo, além de como cada extração existente terá o tamanho aumentado.
        - Considere o espaço necessário pelo diretório temp durante uma atualização de extração. O diretório temp, que armazena uma extração durante a atualização, pode necessitar de um tamanho três vezes maior que o do arquivo final.
    - Backup do repositório:
        - Para obter uma estimativa dos dados do repositório, verifique o tamanho do diretório `<data directory>/pgsql/data/base`.
        - Para obter o tamanho exato dos dados de repositório, abra o arquivo de backup e use o tamanho do arquivo `workgroup.pg_dump`.
- A contagem de núcleos baseia-se nos núcleos "físicos". Núcleos físicos podem representar hardware de servidor reais ou em uma máquina virtual (VM). O hyper-threading é ignorado para a finalidades de contar núcleos.
- A RAM mostrada é o mínimo recomendado para uma instalação de um nó único. A instalação pode funcionar melhor com mais RAM, dependendo da atividade, do número de usuários e dos trabalhos em segundo plano.

Para ver a lista completa de recomendações e os requisitos mínimos, consulte [Requisitos mínimos de hardware e recomendações para o Tableau Server](https://help.tableau.com/current/server-linux/pt-br/server_hardware_min.htm). Para as especificações de hardware, o Tableau testa a escalabilidade internamente, consulte [Recomendações de hardware para instalações de produção](https://help.tableau.com/current/server-linux/pt-br/server_baseline_config.htm#Hardware).

Para obter as recomendações do hardware para o Tableau Server na nuvem, consulte o seguinte:

- [Selecionar um tipo e um tamanho de instância AWS](https://help.tableau.com/current/server-linux/pt-br/ts_aws_virtual_machine_selection.htm)
- [Selecionar um tipo e tamanho da máquina virtual do Google Compute Engine](https://help.tableau.com/current/server-linux/pt-br/ts_gcp_virtual_machine_selection.htm)
- [Seleção de um tipo e um tamanho de máquina virtual do Microsoft Azure](https://help.tableau.com/current/server-linux/pt-br/ts_azure_virtual_machine_selection.htm)

Continue para [Atualização do servidor - Revisar o que mudou](https://help.tableau.com/current/server-linux/pt-br/server-upgrade-prepare-whats-changed.htm).