---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e9f4b11a949eab6cf5ec35a3e738a38404703e161c1fbc673dd97141cb59eee4
title: Antes da instalação...
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/requ.md
canonical_url: https://help.tableau.com/current/server/pt-br/requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 57708113bddf8e53817c21139c3d324e010b3344a4967ee820994d4812930c90
description: Understand requirements and recommendations before installing Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Antes da instalação...

**Observação:** encontre informações adicionais sobre as especificações técnicas para o Tableau Server no site da Web do Tableau, [aqui.](http://www.tableau.com/pt-br/products/techspecs#server "Especificações técnicas do Tableau Server")

Este tópico inclui as solicitações e recomendações que devem ser consideradas antes de instalar o Tableau Server em um ambiente de produção.

- Se você não estiver familiarizado com o Tableau Server e desejar implementá-lo na sua organização, incentivamos que você implemente primeiro o Tableau Server como um único servidor em um ambiente de teste. A maneira mais fácil de fazer uma instalação de servidor único é seguir as etapas em [Começar a instalação](https://help.tableau.com/current/server/pt-br/jumpstart.htm).
- Se você estiver implantando o Tableau Server em um cluster distribuído, revise [Requisitos distribuídos](https://help.tableau.com/current/server/pt-br/distrib_requ.htm) além dos requisitos e das recomendações descritas neste tópico.

## Validando seu plano de implantação do Server

Antes de se comprometer a instalar uma nova implantação do Tableau Server em sua organização, certifique-se de avaliar atentamente suas opções. Para a maioria das organizações, o Tableau Cloud fornecerá uma solução de análise mais confiável, eficiente e econômica em comparação com o Tableau Server auto-hospedado. Para obter informações sobre a viabilidade do Tableau Cloud para sua organização, revise essa postagem no blog, [Should I move my analytics to the cloud? (Devo mover minha análise para a nuvem?)](https://www.tableau.com/pt-br/blog/should-i-move-my-analytics-cloud)

Já está executando o Tableau Server e deseja migrar para o Tableau Cloud? Consulte [Guia de migração manual do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm).

## Recomendações de hardware para instalações de produção

A lista a seguir descreve as recomendações _mínimas_ de hardware para uma instalação de nó único e uso de produção do Tableau Server:

**Importante:** essas recomendações são mínimas e podem não refletir os requisitos da sua instalação e organização. Por exemplo, há vários fatores que podem afetar os requisitos de espaço em disco, incluindo se você publicará ou não extrações, fluxos e o número de pastas de trabalho no Tableau Server. Para obter mais informações sobre o que pode afetar os requisitos de espaço livre em disco, consulte [Requisitos de espaço em disco](https://help.tableau.com/current/server/pt-br/requ_diskspace.htm).

<table class="table--plain"><colgroup><col><col style="width: 214px;"><col><col><col></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Tipo de instalação</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Processador</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>CPU</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Espaço livre em disco</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3"><p>Nó único</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>64 bits (chipsets de x86_64)</li><li>Deve aceitar conjuntos de instruções SSE4.2 e POPCNT</li><li>Os processadores baseados em ARM não são suportados</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>8 núcleos (16 vCPUs), 2.0 GHz ou superior</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Versão 2022.3 e posteriores:</p><ul><li>128 GB</li></ul><p>Versão 2021.4.0 para versão 2022.1.x:</p><ul><li>64 GB</li></ul><p>Versão 2021.3.x e anteriores:</p><ul><li>32 GB</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>50 GB</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Se estiver adicionando o Tableau Prep Conductor à sua instalação do Tableau Server, recomendamos adicionar um segundo nó e dedicá-lo para a execução do Prep Conductor no Tableau Server. Esse nó deve ter um mínimo de quatro núcleos (8 vCPUs) e 16 GB de RAM.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Memória de troca recomendada: configuração padrão do arquivo de paginação do Windows. </td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Implantações empresariais e de vários nós</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" colspan="4"><p colspan="4">Entre em contato com o Tableau para obter orientação técnica.</p><p>Os nós devem atender às recomendações mínimas de hardware ou excedê-las, exceto:</p><ul><li><p>Nós dedicados do Processador em segundo plano executando até duas instâncias nele, onde 4 núcleos podem ser aceitáveis.</p></li><li><p>Nó dedicado para o Tableau Prep Conductor: mínimo de quatro núcleos (8 vCPUs) e 16 GB de RAM.</p></li><li><p>Nó dedicado para Independent Gateway: mínimo de 2 núcleos (4 vCPUs), 8 GB de RAM e 100 GB de espaço livre em disco.</p></li></ul></td></tr></tbody></table>

**Importante:** o requisito de espaço em disco não pode ser verificado até que você inicialize o TSM.

- O espaço livre em disco será calculado após a extração do programa de Instalação do Tableau Server. O programa de instalação usa cerca de 1 GB de espaço. Pode ser necessário alocar espaço em disco adicional dependendo de vários fatores, como estar usando extrações.
- **Requisitos de espaço de armazenamento conectado à rede para armazenamento de arquivo externo:** se você estiver planejando configurar o [Tableau Server com armazenamento de arquivo externo](https://help.tableau.com/current/server/pt-br/server_external_filestore_storage.htm), precisará estimar a quantidade de espaço de armazenamento para dedicar em seu armazenamento conectado à rede.
    
    Estimativa do tamanho do armazenamento: você deve levar em consideração a quantidade de armazenamento necessária para publicar e atualizar as extrações. Além disso, você também deve levar em consideração o tamanho do backup do repositório, a menos que escolha especificamente a opção de fazer o backup do repositório separadamente, conforme descrito no tópico [Opção 2: repositório de backup separadamente](https://help.tableau.com/current/server/pt-br/server_external_filestore_storage_backup_restore.htm#backup-repository-separately)
    
    - Extrações:
        - Considere o número de extrações que será publicado no Tableau Server e o tamanho de cada extração. Teste as suas necessidades ao publicar várias extrações no Tableau Server e, em seguida, verifique o espaço em disco usado. Você pode usar essa quantidade de espaço em disco para ajudar a descobrir quantas extrações serão publicadas no Tableau Server no decorrer do tempo, além de como cada extração existente terá o tamanho aumentado.
        - Considere o espaço necessário pelo diretório temp durante uma atualização de extração. O diretório temp, que armazena uma extração durante a atualização, pode necessitar de um tamanho três vezes maior que o do arquivo final.
    - Backup do repositório:
        - Para obter uma estimativa dos dados do repositório, verifique o tamanho do diretório `<data directory>/pgsql/data/base`.
        - Para obter o tamanho exato dos dados de repositório, abra o arquivo de backup e use o tamanho do arquivo `workgroup.pg_dump`.
- A contagem de núcleos baseia-se nos núcleos "físicos". Núcleos físicos podem representar hardware de servidor reais ou em uma máquina virtual (VM). O hyper-threading é ignorado para a finalidades de contar núcleos.
- A RAM mostrada é o mínimo recomendado para uma instalação de um nó único. A instalação pode funcionar melhor com mais RAM, dependendo da atividade, do número de usuários e dos trabalhos em segundo plano.

Para ver a lista completa de recomendações e os requisitos mínimos, consulte [Requisitos mínimos de hardware e recomendações para o Tableau Server](https://help.tableau.com/current/server/pt-br/server_hardware_min.htm). Para as especificações de hardware, o Tableau testa a escalabilidade internamente, consulte [Recomendações de hardware para instalações de produção](https://help.tableau.com/current/server/pt-br/server_baseline_config.htm#Hardware).

Para implementações de nuvem públicas na Amazon Web Services e na Google Cloud Platform, a “vCPU” é na realidade uma CPU de hiper processamento e não um núcleo de CPU total. Ao dimensionar as instâncias na nuvem, é preciso ter o dobro de vCPU que o informado nos requisitos de núcleo de CPU do Tableau Server (8 vCPU necessária para uma instalação de avaliação gratuita mínima, 16 vCPU recomendada para uma instalação de nó único).

## Requisitos do sistema operacional

Os seguintes sistemas operacionais Microsoft Windows Server de 64 bits são aceitos

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Observação:</strong>&nbsp;o Windows Server 2022 <em>não </em>é aceito em versões anteriores a 2023.3.1. A partir de abril de 2023, os instaladores de todas as versões do Tableau Server no Windows anteriores a 2023.3.1 bloquearão a instalação no Windows 2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt=""></td></tr></tbody></table>

Todos os nós em um cluster de vários nós devem ter o mesmo tipo de sistema operacional e a mesma versão principal desse sistema operacional. Por exemplo, todos os nós do Windows Server 2022 .

Você não pode instalar uma instância de vários nós do Tableau Server em uma combinação de nós do Linux e do Windows.

## Diretório de instalação

Por padrão, o Tableau Server será instalado na unidade do sistema. A unidade na qual o Windows está instalado é a unidade do sistema. Na maioria dos casos, a unidade do sistema é a unidade C:\\. Neste caso padrão, o Tableau Server será instalado nos diretórios a seguir:

- `C:\Program Files\Tableau\Tableau Server\packages`
- `C:\ProgramData\Tableau\Tableau Server`

Não especifique um link simbólico ou um local para o diretório de dados em um volume de NFS (Network File System).

### Locais de instalação não padrão

Em vez de instalar na unidade do sistema, algumas organizações instalam aplicativos em uma unidade separada. Durante a instalação (ou com a instalação automática), é possível especificar um local diferente para a instalação. Se você selecionar um drive de instalação ou uma localização de pasta diferente durante a instalação, o diretório de dados do Tableau Server será instalado no mesmo caminho. Ou seja, se você instalar o Tableau em um local não padrão, o caminho `` `C:\ProgramData\Tableau\Tableau Server` `` padrão não será criado.

Ao instalar em um local não padrão, considere o seguinte:

- Pode ser necessário configurar as permissões de conta do usuário Run As manualmente. Se você não usar a conta local predefinida, NetworkServices, como a conta do serviço Run As, será necessário definir as permissões da conta que usará. É necessário definir essas permissões depois de definir Tableau Server. Consulte [Verificar permissões de pasta](https://help.tableau.com/current/server/pt-br/runas_confirm_read_ex.htm).
- Os arquivos de log são armazenados em `<installation path or drive>\data\tabsvc\logs`. O caminho `` `C:\ProgramData\Tableau\Tableau Server`\data\tabsvc\logs `` em uma instalação padrão é convertido em `<installation path or drive>\data\tabsvc\logs`.
- Pode ser necessário especificar o mesmo local ao atualizar para as versões mais recentes do Tableau Server. Para obter mais informações sobre a atualização, consulte [Visão geral da atualização do Tableau Server](https://help.tableau.com/current/server/pt-br/upgrade.htm).
    
    **Observação:** se executar o Tableau Server em uma VM, localmente ou na nuvem, esteja ciente das possíveis complicações relacionadas ao licenciamento. Isso se aplica se você estiver executando o Tableau Server como um autônomo ou em um cluster. Se estiver apenas atualizando o Tableau Server na VM, não será necessário ações adicionais relacionadas ao licenciamento. Caso planeje clonar a VM para criar uma nova produção ou ambiente de teste para atualizar, será necessário desativar as licenças do Tableau Server antes da clonagem. Se não fizer isso, o novo ambiente de VM pode acabar com uma licença não confiável, e qualquer tentativa de atualização poderá falhar.
    
    Para clonar uma VM, certifique-se de que o Tableau Server seja não licenciado (todas as licenças estejam desativadas). Depois de clonar a VM, ative a licença do Tableau nela e dê continuidade à atualização.
- Ao instalar uma instância de vários nós do Tableau Server, o local de instalação (caminho) deve ser o mesmo em todos os nós.

## Tableau Prep Conductor

O Tableau Prep Conductor é um dos processos no Tableau Server. Ele executa um fluxo, verifica as credenciais de conexão e envia alertas se houver falha em um fluxo. O Tableau Prep Conductor usa a funcionalidade de agendamento e monitoramento do Tableau Server para automatizar os fluxos em execução para atualizarem a saída do fluxo, em vez de fazer logon no Tableau Prep Builder para executar manualmente fluxos individuais à medida que seus dados são alterados.

O Tableau Prep Conductor é licenciado separadamente e está disponível com a licença do Data Management Para obter mais informações sobre o licenciamento do Tableau Prep Conductor, consulte [Licença Data Management](https://help.tableau.com/current/server/pt-br/dm_license.htm).

Recomendamos habilitar o Tableau Prep Conductor em um nó dedicado. Para obter mais informações:

- Se estiver instalando um novo Tableau Server, consulte [Etapa 1 (nova instalação): instalar o Tableau Server com o Tableau Prep Conductor](https://help.tableau.com/current/server/pt-br/prep_conductor_new_install.htm).
- Se você estiver adicionando o Tableau Prep Conductor a uma instalação existente do Tableau Server, consulte o tópico [Etapa 1 (instalação existente): habilitar o Tableau Prep Conductor](https://help.tableau.com/current/server/pt-br/prep_conductor_add_to_existing_install.htm).

## Requisitos adicionais

Certifique-se de que o seu ambiente também atenda aos requisitos adicionais a seguir:

**Nome de host**

- O Tableau Server deve resolver o hosthame para um endereço IP usando o servidor de nomes de domínio (DNS) ou com um arquivo de host local no computador que está executando o Tableau Server. Por padrão, os arquivos de host são armazenados em `\Windows\System32\Drivers\etc\hosts`.
- O nome de host do servidor não deve ser alterado após iniciar o Tableau Services Manager durante o processo de instalação. Por exemplo, isso pode acontecer se o pacote cloud-init for usado para inicializar uma máquina virtual e o Tableau Server for instalado nesta máquina.
- Os nomes do host que incluem sublinhado (\_) não são compatíveis com o Tableau Server.

**Capacidade de resposta do DNS**

Os servidores de nomes de domínio configurados para os nós do Tableau Server devem responder de forma rápida e confiável às consultas de registros A e AAAA para nomes de host usados durante a resolução de runtime. Isso inclui o retorno de respostas negativas oportunas (por exemplo, NXDOMAIN) quando um nome de host não está registrado. Respostas lentas do DNS ou tempos limite podem causar atrasos de conexão e consulta.

**Endereço IP estáticos**

O computador no qual o Tableau Server for instalado deve ter um endereço de IPv4 ou IPv6 estático.

Se IPv4 e IPv6 estiverem ativados ou várias placas de rede (NICs) estiverem sendo usadas, pode ocorrer um comportamento inesperado. Para obter mais informações, consulte a seguir:

- **Para implantações do Tableau Server em execução no Windows Server 2019:** alterações no comportamento de configuração IPv6 do Windows Server 2019 podem resultar em IPv6 tendo precedência sobre IPv4. Para verificar a precedência do IPv6, revise o artigo [Os IPs do Tableau Server foram alterados e nem todos os serviços TSM estão funcionando corretamente](https://help.salesforce.com/s/articleView?id=001474911&type=1) na Base de conhecimento do Tableau e atualize as configurações do computador.
- **Quando vários NICs estão sendo usados:** Em implantações em que vários NICs são usados, revise [Solucionar problemas de status de processos inconsistente](https://help.tableau.com/current/server/pt-br/trouble_inconsistent_process_status.htm) para melhores práticas.

**Drivers de banco de dados**

Para conectar-se a fontes de dados específicas, o computador no qual o Tableau Server for instalado deve ter os drivers de banco de dados corretos instalados. Para obter mais informações, consulte [Drivers de banco de dados](https://help.tableau.com/current/server/pt-br/dbdriver.htm).

**Portas disponíveis**

O TSM e Tableau Server precisam de uma porta TCP para que você os acesse. O padrão do TSM é a porta 8850 e o padrão do serviço de Gateway do Tableau Server é a porta 80. Recomendamos certificar que as portas 8850 e 80 não estejam sendo usadas no seu sistema antes de instalar o Tableau Server. Se essas portas não estiverem disponíveis, as portas de TSM e gateway podem ser dinamicamente remapeadas a números de porta diferente e, atualmente, não há interface para exibir para qual porta eles foram remapeados.

Se estiver instalando o Tableau Server em um computador que também executa o IIS (não é uma implantação recomendada), você deverá modificar o número da porta do gateway do Tableau para evitar conflito com o IIS. É possível especificar um número de porta de gateway diferente durante o processo de configuração.

Consulte [Portas do Tableau Services Manager](https://help.tableau.com/current/server/pt-br/ports.htm).

**Configuração do firewall local**

Se você estiver executando um firewall no computador onde o Tableau Server será instalado, você precisará abrir as seguintes portas padrão para o tráfego do Tableau Server. Todos os números de porta, exceto 443, podem ser alterados.

<table class="simple-table" style=""><colgroup><col style="width: 10%;"><col style="width: 10%;"><col style="width: 50%;"><col><col></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th rowspan="2" style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">Porta</th><th rowspan="2" style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">TCP/UDP</th><th rowspan="2" style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">Usada por&nbsp;...</th><th colspan="2" class="TableStyle-Basic-Border-HeadD-Column1-Header1">TIPO DE INSTALAÇÃO</th></tr><tr class="TableStyle-Basic-Border-Head-Header1"><th style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">Todos</th><th style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadD-Column1-Header1"><p>Distribuída / Alta disponibilidade</p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">80</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gateway</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">443</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">SSL. Quando o Tableau Server estiver configurado para SSL, o servidor de aplicativos redirecionará as solicitações para essa porta. Não altere essa porta.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8850</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Services Manager.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8060</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Banco de dados do PostgreSQL.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8061</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Porta de verificação de backup do PostgreSQL</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><strong>X</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8000-9000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Intervalo de portas reservado por padrão para mapeamento dinâmico de processos do Tableau</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><b>X</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">27000-27009</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Intervalo de portas usado pelo Tableau Server para serviço de Licenciamento. Esse intervalo deve estar aberto no nó que executa o serviço de Licenciamento e acessível por meio de outros nós. Por padrão, o nó inicial executa o serviço de Licenciamento.</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;">&nbsp;</td></tr></tbody></table>

Consulte [Portas do Tableau Services Manager](https://help.tableau.com/current/server/pt-br/ports.htm)

Para obter informações sobre a configuração do firewall local do Windows, consulte a documentação do produto da Microsoft.

**Administrador local**

A conta usada para executar a Configuração deve ser um membro do grupo de administradores locais no computador Windows no qual o Tableau Server está instalado.

Por padrão, você também deve usar uma conta com direitos de administrador local para executar a interface do usuário na Web do Tableau Services Manager (TSM) e ferramentas CLI. No entanto, depois de instalar o Tableau Server, você pode especificar um grupo Windows para administração do TSM. Consulte [Configurar um grupo de administração do TSM personalizado](https://help.tableau.com/current/server/pt-br/security_tsm_admin_group.htm).

Use o TSM para configurar os componentes do Tableau Server que dependem do acesso a nível de sistema operacional, como processos, autenticação, arquivos de registro, licenciamento e alertas. Consulte [Autenticação TSM](https://help.tableau.com/current/server/pt-br/tsm_overview.htm#Authenti).

A administração específica do Tableau, como a importação de usuários, criação de sites, criação na Web etc., é executada por administradores do Tableau Server. Você pode configurar essas contas administrativas atribuindo funções aos usuários após a instalação. A conta inicial de administrador do Tableau Server é criada como parte do processo de instalação. Consulte [Adicionar uma conta de administrador](https://help.tableau.com/current/server/pt-br/startup.htm).

**Conta de serviço Run As**

A conta de serviço Run As para a execução do serviço do Tableau Server será útil se você estiver usando a autenticação NT com fontes de dados ou se estiver planejando fazer a representação do SQL Server. Para obter mais informações, consulte [Conta de serviço Run As](https://help.tableau.com/current/server/pt-br/runas.htm) e [Representação do SQL Server](https://help.tableau.com/current/server/pt-br/impers.htm).

Em algumas empresas, Políticas de grupo ou outras soluções de gerenciamento de sistema são usadas para padronizar permissões e contas nos servidores de aplicações. Se sua empresa executar tal solução, configure o sistema para acomodar as permissões de pasta exigidas pela conta de serviço Run As. Consulte [Verificar permissões de pasta](https://help.tableau.com/current/server/pt-br/runas_confirm_read_ex.htm).

**Software antivírus**

O software antivírus que verifica os diretórios usados pelo Tableau Server pode interferir na instalação e no uso contínuo do Tableau Server. Em alguns casos, isso pode resultar em falhas de instalação, problemas de inicialização do Tableau Server ou afetar o desempenho. Se você planeja executar um software antivírus no computador que executa o Tableau Server, siga as recomendações na [Base de dados de conhecimento](https://kb.tableau.com/articles/howto/improving-performance-by-using-antivirus-exclusions?lang=pt-br).

_Continue para a próxima etapa: [Instalação e configuração do Tableau Server](https://help.tableau.com/current/server/pt-br/install_config_top.htm)._