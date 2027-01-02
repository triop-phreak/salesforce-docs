---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a7c7b1b15d500ecf83666985763673ece14ca3129f99847b2f501dd2d2a802d8
title: Planejar a implantação do Bridge
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/to_bridge_scale.md
canonical_url: https://help.tableau.com/current/online/pt-br/to_bridge_scale.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a75dcb04124a6f45b28dd64c5374018823f4196f48a8d9ff464827e45e253d7a
description: Plan and optimize your Tableau Bridge deployment.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Planejar a implantação do Bridge

Como administrador de site, se você estiver configurando o Tableau Bridge pela primeira vez ou atualizando, há um conjunto de recomendações, práticas recomendadas e tarefas de planejamento a ser seguido para otimizar o Bridge para sua organização.

Para obter uma visão geral do Bridge, consulte [Usar o Bridge para manter os dados atualizados](https://help.tableau.com/current/online/pt-br/qs_refresh_local_data.htm).

Antes de implantar o Bridge, revise as seguintes informações para ajudá-lo, como administrador de site, a entender os diferentes componentes do Bridge, como esses componentes funcionam em conjunto e como eles afetam a implantação do Bridge.

### Software do Bridge

O Bridge é um software independente, fornecido sem custo adicional, para usar em conjunto com o Tableau Cloud.O Bridge é um "thin client" que você instala atrás de um firewall para permitir a conectividade entre dados da rede privada e o Tableau Cloud.

Para aproveitar as últimas atualizações de segurança e recursos, instale sempre a versão mais recente do cliente Bridge na página [Downloads](https://www.tableau.com/pt-br/support/releases/bridge).Para obter mais informações, consulte o tópico [Instalação do Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_install.htm).

Na maioria dos casos, você será proprietário da configuração e do gerenciamento de vários clientes, ou pools de clientes, na sua organização.

- Os clientes só podem ser inscritos em um site de cada vez.
- Não há limite de quantos clientes podem ser inscritos em um site.

### Drivers de banco de dados

Para facilitar a conectividade entre os dados da rede privada e o Tableau Cloud, o Bridge exige que os drivers se comuniquem com alguns bancos de dados.Alguns software de driver são instalados com o cliente.Outros software de driver devem ser baixados e instalados separadamente.Para obter mais informações, consulte a seção [Instalação do Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_install.htm#database-drivers) no tópico Instalação do Bridge.

### Capacidade de agrupamento

Por padrão, as tarefas de atualização de dados, as consultas em tempo real e as fontes de dados ou conexões virtuais que usam as conexões de extração atualizadas com agendas do atualização do Bridge são distribuídas e têm um balanceamento de carga entre os clientes disponíveis no pool.O Tableau Cloud envia cada trabalho para um dos clientes conectados no pool.Não é possível escolher qual cliente executa um trabalho.Clientes exibidos como **Desconectado** não recebem trabalhos.

| Tarefa de atualização de dados | Suporte ao agrupamento | Capacidade de simultaneidade |
| --- | --- | --- |
| Consulta em tempo real | Sim | 16 consultas em tempo real por cliente |
| Extrair conexão – Agendas de atualização Bridge (fontes de dados publicadas) | Sim | 10 atualizações por cliente ([podem ser configuradas](https://help.tableau.com/current/online/pt-br/to_sync_change_computer_site.htm#poolcapacity)) |
| Conexão de extração - Agenda do Bridge herdado | Não |  1 atualização por cliente |

Observação sobre a simultaneidade de consultas em tempo real:

- A capacidade de 16 consultas em tempo real por cliente é uma configuração padrão, e não uma configuração ajustável pelo cliente.
- Quando um cliente atinge esse limite, quaisquer solicitações de entrada adicionais aguardam em uma fila nesse cliente específico; elas não são rejeitadas e não são reatribuídas ou movidas para outro cliente.
- O Tableau Cloud seleciona entre os clientes conectados no pool, independentemente da carga atual do cliente.
- Um limite separado por site também se aplica simultaneamente à sua implantação.

O Bridge foi desenvolvido para escalabilidade vertical e horizontal.Ao configurar a implantação do Bridge considere o seguinte:

- Para um pool de clientes menor, executado em máquinas de especificação superior, cada cliente pode ser dimensionado para executar mais trabalhos de atualização agendados paralelamente.
- Para um pool de clientes maior, executado em máquinas de especificação inferior, embora cada cliente possa executar menos trabalhos de atualização de modo paralelo, individualmente, eles ainda fornecem alto rendimento e capacidade para o pool como um todo.

Para obter informações sobre a capacidade do site do Tableau, consulte [Capacidade de trabalhos simultâneos](https://help.tableau.com/current/online/pt-br/to_site_capacity.htm#concurrent-jobs-capacity).

### Acesso e autenticação de dados

Os dados subjacentes aos quais uma fonte de dados ou conexão virtual se conecta, muitas vezes, exigem autenticação.Se a autenticação for necessária, o publicador ou proprietário pode configurar como as credenciais do banco de dados são obtidas.

Para fontes de dados

As opções de configuração de autenticação são: Solicitar usuário ou Senha inserida.

Se a fonte de dados for definida para solicitar usuários, as credenciais do banco de dados não serão armazenadas com a conexão.Isso significa que um usuário que abre a fonte de dados (ou pasta de trabalho que usa a fonte de dados) deve inserir suas próprias credenciais de banco de dados para acessar os dados.Se uma fonte de dados for configurada com a senha inserida, as credenciais do banco de dados serão salvas com a conexão e usadas por qualquer pessoa que acesse a fonte dos dados (ou pasta de trabalho que usa a fonte de dados).Para obter mais informações, consulte [Definir credenciais para acessar os dados de trabalho publicados](https://help.tableau.com/current/pro/desktop/pt-br/publishing_sharing_authentication.htm).

**Para conexões virtuais**

As credenciais do banco de dados são armazenadas com uma conexão de conexão virtual e usadas por qualquer pessoa que a acessa.

### Gerenciamento de conteúdo

Na maioria dos casos, o administrador de site é o proprietário e gerencia os clientes do Bridge.Os proprietários de conteúdo gerenciam sozinhos as fontes de dados ou conexões virtuais para tarefas que vão da publicação à atualização das credenciais do banco de dados e as agendas de atualização.

### Tempos limites

O Tableau Cloud (não o Bridge) impõe um limite de tempo de 15 minutos.Este limite se aplica por solicitação a consultas em tempo real e atualizações de extração de fonte de dados incorporada (EDS) e inclui qualquer tempo gasto aguardando na fila do cliente Bridge.Uma sessão de usuário pode durar mais tempo no geral porque uma sessão pode conter várias solicitações individuais.Esse limite de 15 minutos não se aplica a atualizações de extração de fonte de dados publicada (PDS), que seguem um limite de tempo padrão de 24 horas (configurável pelo cliente).

Quando o limite de 15 minutos for atingido:

- Você receberá um erro de tempo limite na interface.
- O Tableau Cloud para de aguardar a resposta.No entanto, ele não faz nada para cancelar ou interromper a consulta em execução no banco de dados subjacente.
- A consulta continua a ser executada no banco de dados, consumindo a capacidade do cliente do Bridge até ser concluída.
- Quando a consulta finalmente retorna, o resultado tardio é descartado.

Para obter mais informações, consulte [Alterar as configurações do cliente do Bridge](https://help.tableau.com/current/online/pt-br/to_sync_change_computer_site.htm#timeout).

### Recomendações do hardware

A tabela a seguir mostra as diretrizes de hardware para ambientes virtuais com o Bridge.Essas diretrizes são baseadas no número de atualizações simultâneas que você precisa que cada cliente possa executar paralelamente.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" rowspan="2">&nbsp;</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" colspan="2" style="text-align: center;">Atualizações executadas paralelamente por cliente</th></tr><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: left;">&lt;=5</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">&lt;=10</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">vCPU</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">8</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">RAM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">16 GB</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">32 GB</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">NVMe SSD</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">150 GB</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">300 GB</td></tr></tbody></table>

**Considerações sobre o espaço em disco**

O espaço livre necessário é determinado pelo tamanho combinado das extrações de dados (os arquivos .hyper) criadas paralelamente no cliente Bridge.Esse processo é semelhante à criação de uma extração no Tableau Desktop, onde o arquivo de extração precisa ser salvo temporariamente no disco.

Para planejar o espaço em disco, calcule o tamanho máximo das fontes de dados que você espera atualizar simultaneamente.Verifique se a unidade do sistema tem pelo menos essa quantidade de espaço livre, além de um buffer, para acomodar os arquivos temporários.

Para o Tableau Bridge no Windows, é importante considerar o uso temporário de disco em seu planejamento.Consulte a seção abaixo, [Planejamento do espaço em disco para Windows](#disk-windows).

**Ambientes virtuais**

Todos os produtos da Tableau operam em ambientes virtualizados quando configurados com o sistema operacional Windows subjacente adequado e os requisitos mínimos de hardware.

- Amazon EC2
- Ambientes Citrix (sem streaming)
- Google Cloud Platform
- Microsoft Azure
- Microsoft Hyper-V
- Paralelos
- Vmware

## Implantação do Linux

Para usar o Bridge no Linux, você deve criar uma imagem Docker personalizada, instalar o pacote RPM e, em seguida, executar o Bridge de dentro da imagem do contêiner.O projeto Bridge no Linux é compatível apenas com Red Hat e Amazon Linux.Para obter mais informações, consulte [Instalação do Bridge para Linux para contêineres](https://help.tableau.com/current/online/pt-br/to_bridge_linux_install.htm).

## **Implantação do Windows**

A Tableau recomenda instalar o cliente Bridge em um computador protegido por firewall.Execute apenas um cliente do Bridge por computador e configure-o no modo de serviço.Não execute vários clientes na mesma máquina.Isso inclui entrar a partir de contas de usuário separadas do Windows ou usar contas diferentes do Tableau Cloud.Fazer isso desestabiliza o cliente e desencadeia encerramentos inesperados do serviço.

**Observação:** se vários clientes estiverem sendo executados em diferentes contas de usuário do Windows, o Tableau Cloud lista cada um como um cliente separado adicionando um número ao nome da máquina (como MYPC\_1), e ambos podem ser exibidos como Conectado.Se observar isso, saia e feche o Bridge em todas as contas de usuário secundárias para evitar conflitos com sua implantação no **modo de serviço**.

- Microsoft Windows 10 ou posterior, 64 bits
- Windows Server 2016, Windows Server 2019, Windows Server 2022
    
    **Observação:** o Windows Server 2025 ainda não é aceito. Para obter mais informações, consulte o artigo do Knowledge do produto, [O Tableau Server não é compatível com o Windows Server 2025](https://help.salesforce.com/s/articleView?id=004811287&type=1).
- As CPUs devem suportar conjuntos de instruções SSE4.2 e POPCNT

Para obter mais informações, consulte [Requisitos do cliente Windows](https://help.tableau.com/current/online/pt-br/to_bridge_client.htm#reqs).[Requisitos do cliente Windows](https://help.tableau.com/current/online/pt-br/to_bridge_client.htm#reqs)

### Planejamento do espaço em disco para Windows

A principal preocupação com o planejamento de espaço em disco ao implantar o Tableau Bridge no Windows é garantir que haja espaço livre adequado disponível na unidade do sistema (normalmente C:), independentemente de onde o aplicativo Tableau Bridge está instalado:

- Comportamento padrão: ao contrário do Tableau Server, que move todos os seus arquivos para a unidade de instalação escolhida, o cliente Tableau Bridge usa as configurações padrão de perfil de Windows do usuário que o executa.
- Local de utilização: o espaço em disco significativo necessário para atualizações de extração é consumido pelos arquivos temporários (TEMP/TMP) e pela pasta Meu repositório do Tableau Bridge.
- Dependência da unidade do sistema: a menos que o administrador do Windows tenha alterado explicitamente as configurações de perfil padrão do usuário, os diretórios TEMP e os perfis de usuário residirão na unidade do sistema (por exemplo, C:), mesmo se o cliente Bridge estiver instalado em uma unidade separada (por exemplo, D:).

Sempre confirme se a unidade do sistema (C:) tem espaço livre em disco suficiente para lidar com os arquivos temporários gerados durante a criação da extração, pois esse é o local padrão das pastas TEMP/TMP.

### Contas necessárias para Windows

Há dois tipos de contas exigidas pela implantação do Bridge: uma conta de serviço do Windows e uma conta do Tableau Cloud.

**Conta de serviços do Windows**

Os clientes do Bridge podem operar em um dos dois modos: aplicativo ou serviço.Para executar o cliente no modo Serviço, é necessária uma conta de serviços do Windows, com o privilégio “fazer logon como usuário”.O modo Serviço permite que o cliente seja executado continuamente sem um usuário conectado.O modo Serviço é recomendado para aceitar 1) fontes de dados ou conexões virtuais com conexões em tempo real para dados da rede privada e 2) balanceamento de carga (agrupamento) dos clientes.Para obter mais informações sobre cada modo, consulte [Sobre o cliente do Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_client.htm).

**Observação:** recomendamos que não sejam executados mais do que 10 clientes em uma única conta de serviços do Windows.

**Conta do Tableau Cloud**

O Tableau Cloud autentica o cliente pelo usuário que está conectado e gerenciando o cliente.Portanto, é necessária uma conta de administrador de site do Tableau Cloud para executar determinadas tarefas de gerenciamento, como adicionar ou remover um cliente de um pool, no cliente e no site do Tableau Cloud.

É necessária uma das seguintes funções no site para gerenciar o Bridge:

- Creator (Administrador de site)
- Explorer (Administrador de site)

As funções de site não administrador, Creator e Explorer podem publicar fontes de dados, atualizar dados e usar o Bridge para facilitar as conexões ao vivo e extrair entre Tableau Cloud e dados de rede privada.A função Creator ou Explorer e o Gerenciamento de Dados são necessários para publicar conexões virtuais e atualizar dados com o Bridge.

#### Capacidade de agendamento

Como os clientes Bridge podem ser facilmente conectados e desconectados, você pode aproveitar scripts para agendar a capacidade do Bridge (ou seja, o número de máquinas clientes em execução) antes das cargas de trabalho de atualização de dados antecipadas.

Por exemplo, se os clientes Bridge são executados em máquinas virtuais na AWS, os seguintes recursos da AWS podem ajudar você a começar com o agendamento: 

- [AWS Instance Scheduler](https://docs.aws.amazon.com/solutions/latest/instance-scheduler/welcome.html)
- [Como interrompo e inicio minhas instâncias usando o AWS Instance Scheduler?](https://aws.amazon.com/premiumsupport/knowledge-center/stop-start-instance-scheduler/)
- [Como faço para interromper e iniciar as instâncias do Amazon EC2 em intervalos regulares usando Lambda?](https://aws.amazon.com/premiumsupport/knowledge-center/start-stop-lambda-cloudwatch/)

### Nova implantação do Bridge no Windows

Para Implantar o Bridge, faça o seguinte:

1. Para cada máquina, faça logon usando sua conta de serviços do Windows e instale o cliente mais recente.
2. Após a instalação, faça logon no cliente usando as credenciais do administrador de site do Tableau Cloud para garantir que o cliente esteja [em execução no modo Serviço](https://help.tableau.com/current/online/pt-br/to_bridge_client.htm) (ativo por padrão).
3. Abra um navegador, faça logon no Tableau Cloud usando as credenciais de administrador de site e acesse a página de configurações do Bridge para garantir que:
    
    1. [Os clientes instalados estejam devidamente vinculados ao site.](https://help.tableau.com/current/online/pt-br/to_enable_bridge_live_connections.htm#step-1-ensure-clients-can-connect-to-the-site)
    2. [Os clientes fazem parte do pool de clientes.](https://help.tableau.com/current/online/pt-br/to_enable_bridge_live_connections.htm#step-2-enable-pooling)
4. [Monitore](https://help.tableau.com/current/online/pt-br/to_enable_bridge_live_connections.htm#monitor-data-freshness-tasks) as consultas em tempo real do Bridge usando a exibição administrativa Fontes de dados conectadas do Bridge e atualize os trabalhos na página Trabalhos no Tableau Cloud.

## Atualizar uma implantação do Bridge existente

Tal como acontece com as versões anteriores, as melhorias empresariais nesta versão são projetadas para complementar sua implantação existente do Bridge.Tal como acontece com outras implantações, recomendamos as seguintes etapas abaixo.

**Observações:** 

- Sites com pools padrão não podem ser configurados para acessar uma rede privada específica.Para reduzir o escopo de acesso desse pool e habilitar recursos de agendamento mais avançados, recomendamos que você crie novos pools e os mapeie para domínios específicos.Para obter mais informações, consulte [Etapa 2: configurar um pool](https://help.tableau.com/current/online/pt-br/to_enable_bridge_live_connections.htm#step2).
- Como os pools de ponte são mapeados para e atualizam os dados de domínios específicos, é altamente recomendável que as fontes de dados extraídas que contêm conexões com vários domínios sejam atualizadas de uma das seguintes maneiras:
    
    - Consolide os locais de dados subjacentes para que as conexões estejam no mesmo domínio
    - Altere o tipo de cada conexão para usar a consulta em tempo real
    - Converta cada conexão a uma fonte de dados
    - Configure regras de roteamento no escopo do projeto para direcionar o tráfego entre domínios.Para obter mais informações, consulte [Gerenciar regras de roteamento.](https://help.tableau.com/current/online/pt-br/routing_rules.htm)
- Ao usar 1) Tableau Desktop em um Mac, 2) publicar uma fonte de dados baseada em arquivo de um compartilhamento de arquivo de rede do Windows e, em seguida, 3) configurar uma agenda de atualização do Bridge, as atualizações falharão. Se esta fonte de dados baseada em arquivo for um recurso crítico de negócios para sua organização, considere configurar uma agenda do Bridge herdado em vez disso. Para obter mais informações, consulte [Configurar uma agenda do Bridge herdado](https://help.tableau.com/current/online/pt-br/to_sync_schedule.htm#Set).
- As fontes de dados existentes, incluindo todas as fontes de dados baseadas em arquivo, que já estão configuradas com agendamentos Bridge herdado e associadas a clientes específicos, continuarão a funcionar conforme o esperado.**Importante:** o suporte para programações de Bridge legado será removido na versão 2025.2. Para garantir uma transição tranquila, recomendamos que você use as agendas de atualização do Bridge. Para obter mais informações, consulte [Migrar do Bridge herdado para agendas de atualização do Bridge](https://help.tableau.com/current/online/pt-br/to_sync_schedule.htm#migrate).

### Etapas da atualização

1. Adicione novos clientes.
2. Crie novos pools, mapeie domínios para um pool e atribua clientes da versão aos pools.
    
    Siga os procedimentos descritos em [Etapa 2: configurar um pool](https://help.tableau.com/current/online/pt-br/to_enable_bridge_live_connections.htm#step2), [Etapa 3: configurar regras de roteamento para seus pools](https://help.tableau.com/current/online/pt-br/to_enable_bridge_live_connections.htm#step3) e [Etapa 4: adicionar clientes a um pool](https://help.tableau.com/current/online/pt-br/to_enable_bridge_live_connections.htm#step4).
3. Se você tiver agendas herdadas do Bridge, solicite aos proprietários da fonte de dados que convertam as agendas (herdadas).Consulte [Migrar agendas de atualização do Bridge herdado para o Bridge](https://help.tableau.com/current/online/pt-br/to_sync_schedule.htm#migrate-from-bridge-legacy-to-online-schedules).
    
    > [!IMPORTANT]
    > 
    > **Importante:** recomendamos que os proprietários de fontes de dados iniciem o processo convertendo as agendas de atualização para fontes de dados de extração que sejam menos críticas aos negócios diários.Isso ocorre porque a conversão das agendas de atualização do Bridge herdado para o Bridge excluirá imediatamente as agendas de atualização existentes.
4. Atualize os clientes existentes.Para obter mais informações, consulte [Instalação do Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_install.htm#upgrade).
5. Adicione clientes existentes a um pool.

Após a atualização, certifique-se de que os clientes atualizados estejam em execução como um serviço do Windows e, em seguida, adicione-os ao pool.Para obter mais informações, consulte [Etapa 4: adicionar clientes a um pool](https://help.tableau.com/current/online/pt-br/to_enable_bridge_live_connections.htm#step4).

## Outros artigos nesta seção