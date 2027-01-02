---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ba8a10958165162ec0d9298c2153a463dee3780a0f236ee691bff37c34a2302
title: Configurações de linha de base recomendadas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/server_baseline_config.md
canonical_url: https://help.tableau.com/current/server/pt-br/server_baseline_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9e9f66a4824819061c5721f0f41f624f2115177324436492c0ab0322593db18c
description: Understand recommended baseline configurations for Tableau Server deployments.
---
[Pular para o conteúdo principal](#main-content)

# Configurações de linha de base recomendadas

Determinar a topologia (número de nós, de processos do Tableau Server) da sua implantação do Tableau Server requer considerar estas variáveis: seu ambiente, fontes de dados e gerenciamento para fornecer acesso aos dados de autoatendimento, fluxo de trabalho e uso. Contudo, você pode não ter informações suficientes sobre essas variáveis ao implantar o Tableau Server pela primeira vez Este tópico descreve três arquiteturas de linha de base que podem ser usadas como pontos iniciais para suas instalações do Tableau Server.

## Validando seu plano de implantação do Server

Antes de se comprometer a instalar uma nova implantação do Tableau Server em sua organização, certifique-se de avaliar atentamente suas opções. Para a maioria das organizações, o Tableau Cloud fornecerá uma solução de análise mais confiável, eficiente e econômica em comparação com o Tableau Server auto-hospedado. Para obter informações sobre a viabilidade do Tableau Cloud para sua organização, revise essa postagem no blog, [Should I move my analytics to the cloud? (Devo mover minha análise para a nuvem?)](https://www.tableau.com/pt-br/blog/should-i-move-my-analytics-cloud)

Já está executando o Tableau Server e deseja migrar para o Tableau Cloud? Consulte [Guia de migração manual do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm).

## Recomendações de hardware para instalações de produção

As recomendações de hardware para instalações de produção do Tableau Server abaixo são baseadas no hardware que a equipe do Tableau usa para testar a escalabilidade do Tableau Server. Sugerimos usar essas recomendações como pontos iniciais das suas implantações de produção. Para implantações de prova de conceito (PoC), recomendamos o uso do Tableau Cloud. Para obter mais informações, consulte [Requisitos de mínimos de hardware para instalação](https://help.tableau.com/current/server/pt-br/server_hardware_min.htm#MinReq).

<table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Tipo de instalação</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Processador</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>CPU</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Espaço livre em disco</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3"><p>Nó único</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>64 bits (chipsets de x86_64)</li><li>Deve aceitar conjuntos de instruções SSE4.2 e POPCNT</li><li>Os processadores baseados em ARM não são suportados</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>8 núcleos (16 vCPUs), 2.0 GHz ou superior</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Versão 2022.3 e posteriores:</p><ul><li>128 GB</li></ul><p>Versão 2021.4.0 para versão 2022.1.x:</p><ul><li>64 GB</li></ul><p>Versão 2021.3.x e anteriores:</p><ul><li>32 GB</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>500 GB - 1 TB</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Se estiver adicionando o Tableau Prep Conductor à sua instalação do Tableau Server, recomendamos adicionar um segundo nó e dedicá-lo para a execução do Prep Conductor no Tableau Server. Esse nó deve ter um mínimo de quatro núcleos (8 vCPUs) e 16 GB de RAM.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Memória de troca recomendada: configuração padrão do arquivo de paginação do Windows. </td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Implantações empresariais e de vários nós</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" colspan="4"><p colspan="4">Entre em contato com o Tableau para obter orientação técnica.</p><p>Os nós devem atender às recomendações mínimas de hardware ou excedê-las, exceto:</p><ul><li><p>Nós dedicados do Processador em segundo plano executando até duas instâncias nele, onde 4 núcleos podem ser aceitáveis.</p></li><li><p>Nó dedicado para o Tableau Prep Conductor: mínimo de quatro núcleos (8 vCPUs) e 16 GB de RAM.</p></li><li><p>Nó dedicado para Independent Gateway: mínimo de 2 núcleos (4 vCPUs), 8 GB de RAM e 100 GB de espaço livre em disco.</p></li></ul></td></tr></tbody></table>

**Observação:** o Tableau recomenda afinidade de CPU dedicada para implantações que usam máquinas virtuais. Se estiver executando o Tableau Server em um ambiente virtual, use as práticas recomendadas de seu host da VM para a alocação vCPU em relação ao número de núcleos de CPU físicos no host da VM. Geralmente 2 vCPUs = 1 núcleo físico para o Tableau Server. Por exemplo, para instalações AWS, a recomendação mínima de núcleo 4 core é equivalente a 8 AWS vCPUs. Do mesmo modo, siga as práticas recomendadas pelo provedor de infraestrutura virtual para certificar-se de que o Tableau Server tem acesso aos recursos adequados de computação, memória e dados. Se estiver instalando o Tableau Server em um ambiente virtual ou em uma implantação com base em nuvem, consulte a seção [Máquinas virtuais e implantações da nuvem pública](#virtual_and_cloud) a seguir neste tópico.

### Estimação de espaço em disco

Há diversos fatores que afetam os requisitos de espaço em disco, incluindo se publicará ou não extrações, fluxos e o número de pastas de trabalho no Tableau Server. Para obter mais informações, consulte [Requisitos de espaço em disco](https://help.tableau.com/current/server/pt-br/requ_diskspace.htm).

## Configurações de linha de base

- [Instalações de servidor único](#single_server)
- [Instalação de dois nós - especializada para ambiente de extração mais intenso](#two_node_extract_heavy)
- [Instalação de dois nós - especializada para ambientes de fluxo](#two-node_flow_heavy)
- [Instalações de alta disponibilidade (HA)](#ha)

### Instalações de servidor único

#### Recomendações

Recomendamos usar apenas uma máquina para instalar o Tableau Server para implantações iniciais com uso limitado e que não são de missão crítica. As instalações de servidor único também podem ser expandida para instalação de vários nós conforme aumenta a carga de trabalho.

A seguir algumas instâncias de quando uma instalação de servidor único não for o recomendado para você:

- Se seu sistema for considerado de missão crítica e precisar ter alta disponibilidade. A alta disponibilidade é para minimizar o tempo de inatividade do sistema. É obtida eliminando pontos únicos de falha e tendo um mecanismo de failover confiável. O Tableau Server requer o mínimo de uma configuração de três nós para fornecer redundância e eliminar os pontos únicos de falha. Esse é um dos motivos principais para mover para uma configuração de vários nós.
- Se tiver muitos usuários ativos e muitas atualizações de extração, os dois tipos de carga podem estar competindo pelos mesmo recursos na máquina. Nesse cenário, uma configuração de servidor único pode não ser a opção adequada, pois você pode precisar de nós adicionais especializados para isolar as diferenças de carga de trabalho.

**Observação:** os usuários ativos representam as solicitações interativas, simultâneas feitas no Tableau Server, incluindo o consumo de painéis em um laptop ou dispositivo móvel, criação na Web e conexão a e consulta de fontes de dados publicadas.

#### Configuração do servidor

![Diagrama de topologia para um único nó do Tableau Server](/tableau/current/pt-br/server/pt-br/Img/baseline_config_onenode1.png)

- Nó de servidor único independente com todos os processos instalados.
- Por padrão, o instalador do Tableau Server configura o número de instâncias de processos com base no hardware da máquina. Recomendamos manter a configuração padrão como seu ponto inicial. Abaixo, o número de processos de uma máquina de 8 núcleos.
    
    - VizQL Server: definido como 2 instâncias (cálculo padrão: número de núcleos físicos dividido por 4, até o máximo de 4).
    - Processador em segundo plano, servidor cache e servidor de dados: definido como 2 instâncias.
    - Para todos os outros processos, apenas uma instância do processo é instalada, independente do hardware.

Observação: uma instância do Tableau Prep Conductor é configurada automaticamente com o Processador em segundo plano, quando você tem a Chave do produto do Gerenciamento de dados ativada no servidor. No entanto, recomenda-se que você tenha um nó dedicado para o Tableau Prep Conductor. Se você planeja ter fluxos no Tableau Server, recomendamos usar dois ou mais nós e dedicar um desses nós para executar somente fluxos. A configuração de exemplo descrita acima não inclui o Tableau Prep Conductor porque é um servidor de nó único.

## Instalações em vários nós

Executar o Tableau Server em mais de uma máquina é chamado de instalação em vários nós, instalação distribuída ou de cluster. Há vários motivos para escolher uma instalação em vários nós. Por exemplo,você pode ter ambientes de extração intensos, o que pode significar dedicar alguns recursos de hardware para o processador em segundo plano. Para sistemas com requisitos de alta disponibilidade, é necessário um ambiente de vários nós que tenha ao menos três nós.

### Instalação de dois nós - especializada para ambiente de extração mais intenso

#### Recomendações

Comece com uma instalação de dois nós quando as condições a seguir forem aplicáveis:

- **Extrair ambiente intenso:** a maioria das fontes de dados são extrações. Ter apenas algumas extrações extremamente grandes pode colocar sua implantação nessa categoria, como se você tivesse muitas extrações pequenas.
- **Extrações atualizadas com frequência**: atualizar uma extração é uma tarefa que consome muitos recursos da CPU. As implantações em que extrações são frequentemente atualizadas (por exemplo, várias vezes ao dia durante o horário comercial) são geralmente ajudados pela maior ênfase no processo em segundo plano, que lida com tarefas de atualização.

**Importante:** configurações de dois nós não atendem aos requisitos mínimos de alta disponibilidade. Se precisar de um sistema de alta disponibilidade, consulte [Instalações de alta disponibilidade (HA)](#ha).

#### Configuração do servidor

![Diagrama de topologia de um Tableau Server de dois nós com processo de Processador em segundo plano isolado no segundo nó](/tableau/current/pt-br/server/pt-br/Img/baseline_config_twonode_backgrounder_tsm1.png)

- No nó inicial, instale todos os processos, exceto o processador em segundo plano. Abaixo, o número de instâncias dos processos de uma máquina de 8 núcleos:
    
    - VizQL Server: definido como 2 instâncias. (Cálculo padrão: número de núcleos físicos dividido por 4, até um máximo de 4 ).
    - Servidor cache e servidor de dados: definido como 2 instâncias. Uma instância do Pergunte aos dados (Ask Data) é automaticamente configurada no nó que tem o Servidor de dados.
    
    - Index and Search Server: a memória do Index and Search Server é configurada para melhorar o desempenho usando a opção de configuração `indexandsearchserver.vmopts` do TSM. Para obter mais informações, consulte [Opções do tsm configuration set](https://help.tableau.com/current/server/pt-br/cli_configuration-set_tsm.htm).
    - Para todos os outros processos, apenas uma instância do processo é instalada, independente do hardware. Uma instância do Contêiner de microsserviço interativo é instalada em um nó que tem o Servidor de aplicativo habilitado e uma instância do Contêiner de microsserviço não interativo é instalada em um nó que tem o Processador em segundo plano habilitado.
- Isole o processador em segundo plano no nó adicional. Para calcular o número mínimo de processos do processador em segundo plano a ser executado neste nó, divida o número total de núcleos físicos do computador por 4. Para calcular o número máximo, divida os núcleos físicos totais do computador por dois. No exemplo mostrado acima, ambos os nós estão em máquinas com 8 núcleos físicos. Ao instalar o processador em segundo plano, o Tableau Server instala automaticamente uma instância do Processador de dados.

**Observação:** essa configuração pressupõe que você não tem o Tableau Prep Conductor habilitado no Tableau Server. Se o estiver usando o Tableau Prep Conductor para agendar e gerenciar fluxos e tiver intensa cargas pesado de extração, recomendamos que tenha pelo menos 3 nós e use a configuração de 3 nós descrita posteriormente neste tópico.

Ao monitorar e coletar dados sobre o desempenho e uso, você pode ajustas e configurar o número de instâncias desses processos. Por exemplo, no nó dedicado a executar o processador em segundo plano, inicialmente, você pode definir o número de processos do processador em segundo plano como o mínimo recomendado (número total de núcleos dividido por quatro), e aumentar o número de processos do processador em segundo plano posteriormente, se achar que:

- As extrações estão demoram muito para serem concluídas
- As assinaturas e alertas não estão sendo concluídas no tempo determinado

Para nós dedicados do processador em segundo plano ou do Tableau Prep Conductor, dependendo da carga de trabalho e dos recursos do sistema, pode ser necessário aumentar ou diminuir o número de instâncias do processador em segundo plano ou do Tableau Prep Conductor. Ajustar o número dessas instâncias pode impactar o desempenho do nó de maneiras positivas e negativas. Você é responsável por monitorar cuidadosamente os recursos de RAM e CPU e outros aspectos do Tableau Server para determinar a melhor configuração para seu ambiente e cargas de trabalho. As recomendações descritas aqui são pontos de partida projetados para lidar com o caso de uso médio e podem não ser adequadas às suas necessidades específicas. Se precisar de mais ajuda, entre em contato com os [Serviços profissionais do Tableau](https://www.tableau.com/pt-br/resources/teams-organizations/professional-services).

Para obter mais informações sobre o ajuste de desempenho, consulte o tópico [Ajuste de desempenho](https://help.tableau.com/current/server/pt-br/perf_tuning.htm).

### Instalação de dois nós - especializada para ambientes de fluxo

Comece com uma configuração de dois nós se estiver planejando publicar, agendar e gerenciar fluxos no Tableau Server.

**Importante:** configurações de dois nós não atendem aos requisitos mínimos de alta disponibilidade. Se precisar de um sistema de alta disponibilidade, consulte [Instalações de alta disponibilidade (HA)](#ha).

#### Configuração do servidor

![Diagrama de topologia de dois nós do Tableau Server com segundo nó dedicado do Prep Conductor. ](/tableau/current/pt-br/server/pt-br/Img/baseline_config_twonode_prepconductor1.png)

- No nó inicial, instale todos os processos. Abaixo, o número de instâncias dos processos de uma máquina de 8 núcleos:
    
    - VizQL Server: definido como 2 instâncias. (Cálculo padrão: número de núcleos físicos dividido por 4, até um máximo de 4 ).
    - Servidor cache e servidor de dados: definido como 2 instâncias. Uma instância do Pergunte aos dados (Ask Data) é automaticamente configurada no nó que tem o Servidor de dados.
    - Processador em segundo plano: mínimo de 2 e máximo de 4. O diagrama acima mostra o máximo para um nó de 8 núcleos. O Tableau Prep Conductor é configurado automaticamente no nó em que você instalou o processador em segundo plano. No nó inicial, defina a função de nó do processador em segundo plano para executar todos os tipos de trabalho incluindo fluxos que usam a configuração `tsm topology set-node-role` do tsm. Para obter mais informações, consulte [tsm topology set-node-role](https://help.tableau.com/current/server/pt-br/cli_topology_tsm.htm#TSMSetNodeRole)
    - Index and Search Server: a memória do Index and Search Server é configurada para melhorar o desempenho usando a opção de configuração `indexandsearchserver.vmopts` do TSM. Para obter mais informações, consulte [Opções do tsm configuration set](https://help.tableau.com/current/server/pt-br/cli_configuration-set_tsm.htm).
    - Para todos os outros processos, apenas uma instância do processo é instalada, independente do hardware. Uma instância do Contêiner de microsserviço interativo é instalada em um nó que tem o Servidor de aplicativo habilitado e uma instância do Contêiner de microsserviço não interativo é instalada em um nó que tem o Processador em segundo plano habilitado.
- No segundo nó, configure o processador de segundo plano e o Tableau Prep Conductor para oferecer suporte aos fluxos.
    
    - Isole o processador em segundo plano no nó adicional e configure-o para executar somente fluxo. Use o comando `tsm topology set-node-role` do tsm para definir essa configuração. Para obter mais informações, consulte [tsm topology set-node-role](https://help.tableau.com/current/server/pt-br/cli_topology_tsm.htm#TSMSetNodeRole)

**Observação:**se você tiver um ambiente de extração pesado e agendar e gerenciar fluxos em seu servidor, ou precisar dar suporte a fluxos com fluxos de trabalho pesados, recomendamos que você use a configuração de 3 nós descrita abaixo.

### Instalações de alta disponibilidade (HA)

#### Recomendações

Uma instalação de alta disponibilidade (HA) do Tableau Server é uma instalação distribuída projetada para maximizar a disponibilidade do Tableau Server. A alta disponibilidade significa que o sistema está disponível com o tempo de inatividade mínimo. Para criar redundância para itens de HA relacionados, como repositório, redundância de arquivo e failover, é necessário um **mínimo de três nós**. A tolerância para tempo de inatividade vai variar em cada empresa, além de depender dos SLAs definidos na sua empresa.

A alta disponibilidade é obtida ao eliminar pontos únicos de falha e ao detectar falhas e configurar um sistema de failover confiável. A HA no Tableau Server é obtida principalmente por:

- Redundância de arquivo com várias instâncias do Armazenamento de arquivos/Processador de dados
- Repositório ativo/passivo em dois nós.
- Index e Search Server em todos os três nós.
- Adicionar um balanceadores de carga externa para certificar-se de que a instalação é robusta para falhas de gateway e de que as solicitações sejam roteadas apenas para funcionamento dos processos de gateway.

#### Configuração do servidor

Configuração de três nós:

![Topologia básica de alta disponibilidade de três nós para o Tableau Server](/tableau/current/pt-br/server/pt-br/Img/baseline_config_ha_tsm1.png)

- Para criar redundância, você precisa adicionar mais nós para hospedar instâncias dos processos do repositório e do armazenamento de arquivo/processador de dados. Você pode adicionar instâncias de outros processos, incluindo várias instâncias de um processo em um nó.
- Para criar redundância para o tipo de tarefas do processador em segundo plano, faça com que um dos nós (nó inicial neste exemplo) execute todos os tipos de tarefas. Os processadores em segundo plano executam todos os tipos de tarefas por padrão. Em um dos nós adicionais, defina o processador em segundo plano para executar somente fluxos e o outro nó adicional para executar todas as tarefas, exceto os fluxos.
- O funcionamento bem-sucedido do Tableau Server depende de um Serviço de coordenação funcionando adequadamente. Para instalações de servidor de três ou mais nós, recomendamos que você adicione instâncias adicionais do Serviço de coordenação implantando um novo ensemble do Serviço de coordenação. Isso oferece redundância e disponibilidade aprimorada caso essa instância apresente problemas. Para obter mais informações, consulte [Implantar um ensemble do Serviço de coordenação](https://help.tableau.com/current/server/pt-br/distrib_ha_zk.htm).
- A memória do Index and Search Server é adicionada a todos os três nós para redundância e pode ser configurada para melhorar o desempenho usando a opção de configuração `indexandsearchserver.vmopts` do TSM. Para obter mais informações, consulte [indexandsearchserver.vmopts](https://help.tableau.com/current/server/pt-br/cli_configuration-set_tsm.htm#indexandsearchserver).
- Para reduzir a vulnerabilidade do sistema, você pode executar vários gateways e instâncias adicionais de alguns dos processos do servidor. O número mínimo de computadores necessários para alcançar essa configuração é três.
- O repositório também foi movido do nó inicial para um dos nós adicionais e uma segunda instância passiva foi adicionada a outro novo nó.
- Uma instância do Contêiner de microsserviço interativo é instalada em um nó que tem o Servidor de aplicativo habilitado e uma instância do Contêiner de microsserviço não interativo é instalada em um nó que tem o Processador em segundo plano habilitado.
    
    Para nós dedicados do processador em segundo plano ou do Tableau Prep Conductor, dependendo da carga de trabalho e dos recursos do sistema, pode ser necessário aumentar ou diminuir o número de instâncias do processador em segundo plano ou do Tableau Prep Conductor. Ajustar o número dessas instâncias no nó pode impactar o desempenho do nó de maneiras positivas e negativas. Você é responsável por monitorar cuidadosamente os recursos de RAM e CPU , e outros aspectos do Tableau Server para determinar a melhor configuração para seu ambiente e cargas de trabalho. As recomendações descritas aqui são pontos de partida projetados para lidar com o caso de uso médio e podem não ser adequadas às suas necessidades específicas. Se precisar de mais ajuda, entre em contato com os [Serviços profissionais do Tableau](https://www.tableau.com/pt-br/resources/teams-organizations/professional-services).

**OBSERVAÇÃO:** em determinadas circunstâncias, você pode desejar limitar os processos em execução no nó inicial. Os motivos para fazer isso incluem querer executar o menor número de processos possível no nó para limitar as solicitações de processamento nele. Você também pode remover os processos licenciados do Tableau Server do nó se tiver uma licença baseada em núcleo e não desejar que os núcleos do nó inicial sejam incluídos no seu uso do núcleo. Para obter mais informações sobre os processos de licença do Tableau Server, consulte [Processos do Tableau Server](https://help.tableau.com/current/server/pt-br/processes.htm) do nó.

### Máquinas virtuais e implantações da nuvem pública

Em geral, as considerações e recomendações neste tópico se aplicam a todo o ambiente virtual e implantações da nuvem.

Se estiver executando o Tableau Server em um ambiente virtual, use as práticas recomendadas de seu host da VM para a alocação vCPU em relação ao número de núcleos de CPU físicos no host da VM. Geralmente 2 vCPUs = 1 núcleo físico para o Tableau Server. Por exemplo, para instalações AWS, a recomendação mínima de núcleo 4 core é equivalente a 8 AWS vCPUs.

Para obter mais informações sobre implantações baseadas em nuvem, consulte

- [Auto-hospedar o Tableau Server em um serviço de nuvem pública](https://help.tableau.com/current/server/pt-br/ts_tableau_server_cloud_overview.htm).

## Configurações além da linha de base

Se você estiver planejando um sistema cuja configuração está além dos limites documentados aqui, entre em contato com os [Serviços de consultoria do Tableau.](https://www.tableau.com/pt-br/support/consulting)

#### Considerações de uso de pico alto do VizQL

Para obter o desempenho ideal do Tableau Server, recomendamos isolar o repositório em um nó dedicado em sua implantação. Se você tiver uma licença do Advanced Management, execute o repositório como um banco de dados externo.

Se sua organização tiver um pico de carga de mais de 1.000 sessões VizQL por hora, também recomendamos executar o Tableau Server no Linux. Neste cenário, as sessões VizQL referem-se a qualquer ação do usuário que exibe ou gera visualizações do Tableau Server.

Para obter mais informações, consulte [Repositório externo do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/server_external_repo.htm).

#### Considerações sobre a recuperação de desastres

Embora as configurações de HA reduzam o tempo de inatividade, você ainda pode encontrar falhas em caso de um desastre ou falhas no hardware. Além das considerações acima, você deve avaliar a importância da recuperação de desastre em sua empresa e planejar uma implantação que o ajude a alcançar os objetivos da recuperação de desastre.

Ao planejar a recuperação de desastre (DR) no ambiente do Tableau, há dois fatores principais a serem considerados:

- Objetivo do tempo de recuperação (RTO), uma medida de quanto tempo de inatividade seu negócio pode aceitar antes de uma recuperação completa.
    
    - Influencia a frequência que você restaura os backups para um cluster alternativo e a quantidade de investimento na infraestrutura.
- Objetivo do ponto de recuperação (RPO), uma medida de quanta perda de dados seu negócio pode tolerar.
    
    - Influencia a frequência que você precisará fazer backups do seu sistema.
    - Para o Tableau Server, o RPO não pode ser mais curto que o tempo levado para concluir um backup completo do seu servidor.

O diagrama abaixo ilustra como planejar para uma gama de requisitos de RTO:

![Um diagrama exibe orientações para planejar os requisitos objetivos do tempo de recuperação.](/tableau/current/pt-br/server/pt-br/Img/baseline_config_dr.png)

#### Escalabilidade do Tableau Server

Estas configurações de linha de base pode não ser suficiente conforme suas necessidades aumentam e são alteradas, e pode ser necessário escalonar o Tableau Server para além dessas configurações. Como outras plataformas empresariais, o Tableau Server escala verticalmente ao adicionar processador, memória e espaço em disco a nós existentes, e escala horizontalmente ao adicionar mais nós a um cluster. Contudo, a escalabilidade e o desempenho são altamente dependentes de sistemas externos e atividade de usuário. A configuração do Tableau Server pode diferenciar dependendo de seus requisitos e variáveis:

![Um diagrama ilustra os fatores que influenciam o desempenho do banco de dados, incluindo ambiente, dados, carga de trabalho e uso.](/tableau/current/pt-br/server/pt-br/Img/baseline_config_variables.png)

Para obter mais informações sobre a escalabilidade Tableau Server e as variáveis que a afetam, consulte [Whitepaper de escabilidade do Tableau Server](https://www.tableau.com/pt-br/learn/whitepapers/tableau-server-scalability-10-5) .