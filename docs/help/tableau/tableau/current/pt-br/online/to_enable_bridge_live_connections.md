---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 844d680ae70e9cdcba3e7120d4b6395d69911f5f0af111871e309723d00d8d3e
title: Configurar os pools
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/to_enable_bridge_live_connections.md
canonical_url: https://help.tableau.com/current/online/pt-br/to_enable_bridge_live_connections.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f80888da59381d4028383c666bbf7e9a6a27787dfc2eccf2b3e11a7d0c20084c
description: Configure pools for load balancing Tableau Bridge clients.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Configurar os pools

Este tópico descreve como os administradores do site podem configurar e gerenciar o pooling para clientes do Bridge.O pooling permite que os clientes em todo o site carregue-m tarefas de atualização de dados de balanceamento de carga para fontes de dados ou conexões virtuais que se conectam a dados de rede privada.

O objetivo de um pool é distribuir (ou balancear carga) de tarefas de atualização de dados entre os clientes disponíveis em um pool cujo acesso tem como escopo um domínio dentro de sua rede privada.Os pools mapeiam para domínios, dando a você a capacidade de dedicar pools para manter dados específicos atualizados e manter a segurança, restringindo o acesso a domínios protegidos em sua rede privada.Os pools mapeiam para domínios por meio de regras de roteamento, permitindo dedicar pools para manter dados específicos atualizados e manter a segurança, restringindo o acesso a domínios protegidos na rede privada.

O Tableau Cloud distribui tarefas aleatoriamente entre os clientes disponíveis em um pool.Se a conexão de um cliente cair no meio da operação, as tarefas em andamento falharão.No entanto, as consultas em tempo real são repetidas imediatamente em outro cliente no pool sem exigir intervenção manual.

Embora o cliente no pool que executa a tarefa de atualização de dados seja escolhido aleatoriamente, se por qualquer motivo um cliente não puder mais executar a tarefa, ela é automaticamente redirecionada para outro cliente disponível no pool.Não é necessária uma intervenção adicional de sua parte ou dos seus usuários para suportar ou gerenciar o pool de clientes.

O pooling é otimizado para manter as fontes de dados ou conexões virtuais que se conectam aos dados em uma ou mais redes privadas atualizadas.O suporte ao pool não se estende a fontes de dados que usam agendas Bridge (herdado).

Em geral, o pooling é otimizado para as seguintes situações:

- **O Bridge é usado como um serviço crítico.**Se a sua organização precisa que a consulta em tempo real e o suporte de atualização agendado estejam disponíveis, mesmo que um cliente fique indisponível.
- **O cliente está dentro da capacidade.**Se o tráfego de site existente ultrapassar a capacidade atual do cliente.
- **Agendamentos gerenciados pelo Tableau Cloud para fontes de dados baseadas em arquivo.**A partir do cliente Bridge versão 2021.4.3, os pools de Bridge permitem agendas de atualização do Bridge para fontes de dados baseadas em arquivo.
- **Manter os dados atualizados em várias redes privadas.**
- **Conexões virtuais.**(Requer Data Management) A ponte é necessária para atualizar os dados em conexões virtuais que se conectam aos dados da rede privada.Para obter mais informações sobre conexões virtuais, consulte [Sobre conexões virtuais e políticas de dados](https://help.tableau.com/current/online/pt-br/dm_vconn_overview.htm).

### Antes de configurar o pool

Antes de configurar o pool de um clientes do site, consulte o seguinte:

- Os clientes devem estar instalados e funcionando.Para obter mais informações sobre software e hardware, consulte [Planejar a implantação do Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_scale.htm#system).
- Os clientes são configurados para executar como serviço.Para obter mais informações, consulte [Modo Aplicativo e Serviço](https://help.tableau.com/current/online/pt-br/to_bridge_client.htm#mode).
- O usuário autenticado em um cliente é um administrador de site do Tableau Cloud.Para obter mais informações sobre a implantação do Bridge, consulte [Planejar a implantação do Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_scale.htm).
- Para manter as conexões virtuais atualizadas, certifique-se de que todos os clientes no pool estejam executando o Bridge 2021.4 (ou posterior).
- Para balancear a carga de fontes de dados baseadas em arquivo, verifique o seguinte:
    - Todos os clientes no pool estejam executando o Bridge 2021.4.3 (ou posterior).
    - As referências aos dados do arquivo devem usar o caminho UNC completo que inclui o nome do servidor ou o nome do host.Para obter mais informações, consulte [Sobre o cliente do Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_client.htm).
    - As fontes de dados baseadas em arquivo são apenas extraídas.

#### Observação sobre as funções de usuário

Somente administradores de site ou usuários com a função de Administrador de site ou Creator (Administrador de site) podem configurar e manter clientes agrupados.Independentemente do tipo de usuário autenticado no cliente, apenas os administradores de site podem adicionar novos pools, adicionar clientes ao pool, remover clientes do pool e monitorar clientes no pool.

#### Observação sobre trabalhos de atualização

A página Trabalhos pode mostrar os trabalhos de atualização do Bridge concluídos, em andamento, pendentes, cancelados e suspensos que usam agendas de atualização do Bridge.Isso inclui atualizações para fontes de dados baseadas em arquivo e não baseadas em arquivo.Para obter mais informações, consulte [Sobre os trabalhos de atualização do Bridge](https://help.tableau.com/current/online/pt-br/server_backgrounder_job_management.htm#bridge).Para obter mais informações sobre várias maneiras de monitorar a atividade do Bridge, consulte [Monitorar tarefas de atualização de dados](https://help.tableau.com/current/online/pt-br/to_bridge_manage.htm#monitor).

### Etapa 1: certifique-se de que os clientes possam se conectar ao site

Para que a Bridge trabalhe com seu site, você deve permitir que os clientes se autentiquem no site.

1. Entre no Tableau Cloud usando as credenciais de administrador de site e ir para a página de Configurações.
2. Clique na guia **Autenticação** e valide se a caixa de seleção **Permitir que os clientes se conectem automaticamente a este site do Tableau Cloud**, do cabeçalho Clientes conectados, está marcada.Para obter mais informações sobre a caixa de seleção, consulte [Acessar sites de clientes conectados](https://help.tableau.com/current/online/pt-br/to_connected_clients.htm).
    
    **Observação:** se habilitada, a opção de clientes conectados deve ser habilitada para oferecer suporte à autenticação multifator com autenticação do Tableau.Se os clientes conectados estiverem desabilitados para o site, o Bridge só pode oferecer suporte à autenticação de nome de usuário e senha do Tableau.

### Etapa 2: configurar um pool

Os pools, que requerem clientes Bridge 2021.4 (ou posterior), ajudam a encaminhar consultas em tempo real e extrair trabalhos de atualização para a rede privada apropriada.Use pools para acessar dados distribuídos por várias redes privadas, habilite atualizações de extração para fontes de dados baseadas em arquivo, e para oferecer suporte a tarefas de atualização de dados para conexões virtuais.

1. Na guia Bridge, em Pooling, clique no botão Adicionar novo pool.
2. Na caixa de diálogo, insira um novo nome de pool na caixa de texto Pool e clique em Salvar.

Depois de configurar pelo menos um pool, como parte do processo de publicação, o Tableau Cloud associa automaticamente certas fontes de dados ou conexões virtuais com Bridge e pools de clientes.

### Etapa 3: configurar regras de roteamento para seus pools

As regras de roteamento informam ao Tableau Cloud qual pool deve atender a consultas em tempo real e atualizações de extração para um domínio de rede privada (ou endereço IP) e, opcionalmente, um ou mais projetos.Gerencie essas regras no Tableau Cloud em **Configurações > Regras de roteamento** do site.Para etapas detalhadas de configuração, consulte [Gerenciar regras de roteamento](https://help.tableau.com/current/online/pt-br/routing_rules.htm).

O número total de pools e regras de roteamento combinados na sua organização não pode exceder 100.

#### Base de roteamento

As decisões de roteamento são tomadas estritamente com base no nome do host ou endereço IP e, ao usar regras de roteamento, no projeto que contém a fonte de dados ou conexão virtual.As cadeias de conexão e os parâmetros de conexão individuais não são avaliados ou usados para rotear.

#### Tipos de regra

- **Permitir**: mapeia o tráfego de rede privada correspondente para um pool nomeado designado.
- **Bloquear**: bloqueia a conectividade do Bridge para o domínio especificado em todo o site.As regras de bloqueio não recebem atribuição de pool e se aplicam a todo o site (não é possível bloquear um domínio apenas para projetos específicos).

#### Domínios compartilhados entre pools

Sem escopo de projeto, um domínio é mapeado para apenas um pool.Com as regras de roteamento, vários pools podem compartilhar o mesmo domínio, desde que cada regra associe o domínio a um conjunto exclusivo de projetos.

Exemplo: rotear o mesmo domínio para pools diferentes

Quando vários projetos precisam acessar o mesmo host subjacente usando recursos dedicados do cliente:

- Regra 1: host `database.myco.lan` + Projeto A → roteia para o Pool A
- Regra 2: host `database.myco.lan` + Projeto B → roteia para o Pool B

Cada regra associa o domínio do host a um projeto distinto.Portanto, ambos os pools podem compartilhar o domínio sem conflito.

#### Gerenciamento de especificações de domínio e IP

Ao configurar regras de roteamento, especifique os nomes de servidor ou endereços IP usados na conexão da fonte de dados ou conexão virtual:

- **Nome de domínio exato**: pode ser um FQDN ou PQDN (por exemplo, mssql.myco.lan, fitness-challenge).Números de porta não são permitidos.
- **Curingas**: use um curinga inicial seguido diretamente por um ponto para abranger subdomínios (por exemplo, \*.myco.lan).
- **Endereço IPv4 exato**: endereços IPv4 literais (por exemplo, 192.168.0.50).Os endereços IPv6 não são compatíveis.
- **Faixas de sub-rede**: use a notação CIDR para definir faixas de IP (por exemplo, 10.0.0.0/16).

Observação: não use `*.tableau.com` em regras de roteamento.O domínio `*.online.tableau.com` é usado para filtragem de proxy para conexões de saída.

#### Sintaxe e diretrizes das regras de roteamento

Use as seguintes regras ao especificar os domínios e projetos para rotear ou restringir o tráfego do Bridge:

- A contagem total combinada de pools e regras de roteamento não pode exceder 100.
- Cada combinação de domínio e projeto deve ser exclusiva; combinações duplicadas não podem ser salvas.
- O domínio ou IP especificado deve ser acessível a todos os clientes do Bridge no pool atribuído.
- O roteamento baseado em projeto avalia o projeto que contém a fonte de dados publicada ou a conexão virtual, não a pasta de trabalho ou o fluxo que a usa.O conteúdo criado na Web tem correspondência apenas por domínio.
- Certifique-se de que exista pelo menos um pool nomeado antes de criar uma regra Permitir.O Pool padrão permanece disponível para retrocompatibilidade, mas os pools nomeados são recomendados.
- Um caractere curinga opcional inicial (\*) inclui todos os subdomínios e deve ser seguido diretamente por um ponto (`*.myco.com`).
- Não inclua números de porta.Os nomes de domínio exatos podem ser um FQDN ou PQDN.
- As entradas de domínio aceitam caracteres alfanuméricos (`A–Z, a–z, 0–9`) e símbolos usuais (`- . * / @ # % & ( ) + = [ ] { } ; : " , < > ? | \`).

**Observação:** não use `*.tableau.com` em regras de roteamento.O domínio `*.online.tableau.com` é usado para filtragem de proxy para conexões de saída.

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 143px;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 338px;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Cenário</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Descrição</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Exemplo</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nome de domínio exato</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pode ser um FQDN ou PQDN.Números de porta não são permitidos.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>myco.com</code></p><p><code>

marketing.myco.com</code></p><p><code>oracle.myco.com</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Faixa de nomes de domínio</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Use um caractere curinga opcional (*) para incluir todos os subdomínios.O * deve ser seguido diretamente por um ponto.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><code>*.myco.com</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Endereço IPv4 exato</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Use um literal IPv4 (abreviações não são permitidas).Os endereços IPv6 não são permitidos</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><p><code>255.255.0.1</code></p><p><code>


192.168.0.0</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Faixa de endereços IPv4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Use a notação de máscara de sub-rede CIDR para incluir um intervalo de endereços IPv4.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><code>255.255.0.1/16</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Regra de bloqueio</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Negação em todo o site.Bloqueia a conectividade do Bridge para hosts correspondentes em todo o site, independentemente do pool.Não aceita uma atribuição de pool.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="font-weight: normal;"><code>oracle.myco.com</code> (Bloqueado)</td></tr></tbody></table>

#### Exemplos de regras de roteamento

**Exemplo 1: dados do banco de dados**

Suponha que você deseja que o Bridge:

- Execute tarefas de atualização de dados para dados localizados em `data.lan` e `sqlserver.myco.lan.`
- Impeça tarefas de atualização de dados para dados localizados em `oracle.myco.lan`.

Para que o Bridge seja compatível com este cenário, configure as seguintes regras em **Configurações > Regras de roteamento** do site:

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 143px;"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Domínio</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Tipo de regra</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Pool</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Projeto</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Resultado</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>*.lan</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Permitir</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Grupo A</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Todos</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Atualiza os dados em <code>data.lan</code>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>sqlserver.myco.lan</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Permitir</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: normal;">Grupo B</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Todos</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Atualiza os dados em<code> sqlserver.myco.lan</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>*.myco.lan</code></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Bloquear</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(Nenhum - em todo o site)</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Todos</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Bloqueia tarefas de atualização de dados em todo o site para <code>*.myco.lan</code> (incluindo<code> oracle.myco.lan</code>), enquanto <code>sqlserver.myco.lan</code> permanece desbloqueado por meio de sua regra Permitir explícita.</td></tr></tbody></table>

**Exemplo 2: dados de arquivo**

Suponha que você tenha dados de arquivo (`\\fileserv.myco.lan\Shared\employees.csv`).Para habilitar o acesso do Bridge a este compartilhamento de arquivos, crie uma regra Permitir atribuída ao pool de destino usando um dos seguintes padrões de domínio:

- Opção 1: `*.lan`
- Opção 2: `*.myco.lan`
- Opção 3: `fileserv.myco.lan`

Observação: a máquina host deve permitir o acesso de rede à pasta compartilhada, as referências devem usar o caminho UNC completo e as fontes de dados baseadas em arquivos são compatível apenas com as atualizações de extração.

### Etapa 4: adicionar clientes a um pool

Siga o procedimento abaixo para atribuir clientes ainda não atribuídos a um pool.

**Observação:** para aceitar tarefas de atualização de dados para todos os dados, certifique-se de que os clientes no pool estejam executando o Bridge 2021.4 (ou posterior).

1. Na guia Bridge na tabela **Clientes não atribuídos**, navegue até o cliente que deseja atribuir a um pool e clique em Atribuir.
2. No menu suspenso Pool, selecione o pool que deseja associar ao cliente.
3. Repita a etapa 2 para cada cliente não atribuído que você deseja incluir no pool.

## Solução de problemas de pooling

**Os trabalhos de atualização do Bridge apresentam falha com um dos erros listados abaixo.**

Os seguintes erros podem ser observados na página Trabalhos e na exibição administrativa Tarefas em segundo plano para não extrações.

- "errorID=NO\_POOLED\_AGENTS\_ASSIGNED"
    
    Esse problema é específico para pools padrão e pode ocorrer por um destes dois motivos: 
    
    - Quando o endereço do servidor ou endereço IP de uma fonte de dados não corresponde a uma regra de roteamento ativa.Isso faz com que os trabalhos de atualização sejam roteados para o Pool padrão, onde pode não haver clientes atribuídos.Certifique-se de que exista uma regra de roteamento Permitir para o domínio e o projeto da fonte de dados e que a regra aponte para um pool ativo.
    - Quando não há clientes no pool padrão.Para resolver esse problema, adicione pelo menos um cliente do Bridge 2020.2 (ou posterior) ao pool padrão.Para obter mais informações, consulte [Etapa 4: adicionar clientes a um pool](#step4).
- "errorID=NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL"
    
    Esse problema pode ocorrer se não houver clientes no pool nomeado.Para resolver esse problema, adicione pelo menos um cliente do Bridge 2021.4 (ou posterior) ao pool nomeado.Para obter mais informações, consulte [Etapa 4: adicionar clientes a um pool](#step4).
- "errorID=NO\_AGENT\_IN\_POOL\_SUPPORTS\_REMOTE\_EXTRACT\_REFRESH"
    
    Esse problema pode ocorrer quando um trabalho de atualização tenta ser executado, sem pelo menos um cliente do Bridge 2020.2 (ou posterior) no pool.Para resolver esse problema, adicione pelo menos um cliente do Bridge 2020.2 (ou posterior) ao pool.Para obter mais informações, consulte [Etapa 3: configurar regras de roteamento para seus pools](#step3).
- "errorID=NO\_POOLED\_AGENTS\_CONNECTED"
    
    Esse problema pode ocorrer quando nenhum dos clientes no pool está disponível para executar tarefas de atualização de dados.Para obter mais informações, consulte a seção [Configurar os pools](#status) acima.
- "errorID=REMOTE\_EXTRACT\_REFRESH\_ALL\_AGENTS\_BUSY" ou "errorMessage: Maximum concurrency reached" no cliente
    
    Esses problemas podem ocorrer se o número de trabalhos de atualização em execução em determinado momento exceder a capacidade do pool de clientes.Para ajudar a resolver esse problema, tente as soluções a seguir: 
    
    - Adicione mais clientes ao pool.Para obter mais informações, consulte [Etapa 4: adicionar clientes a um pool](#step4).
    - Aumente o tamanho da configuração **connectionPool** em cada cliente. Para obter mais informações, consulte [Alterar as configurações do cliente do Bridge](https://help.tableau.com/current/online/pt-br/to_sync_change_computer_site.htm#poolcapacity).
- **"errorID= AGENTS\_IN\_POOL\_REQUIRE\_UPGRADE"**
    
    A partir do Tableau 2021.4, esse problema pode ocorrer quando os clientes no pool precisam ser atualizados para Bridge 2021.4 (ou posterior) para executar tarefas de atualização de dados.Para obter mais informações sobre a atualização de clientes, consulte [Instalação do Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_install.htm#upgrade-bridge).
- **Regras de roteamento duplicadas ou erros de projeto sem correspondência**
    
    Se as consultas falharem ao rotear ou apresentarem erros:
    
    - **Regras duplicadas**: verifique se não existem regras duplicadas que combinem exatamente o mesmo domínio e projeto.
    - **Correspondência de projeto**: verifique se a fonte de dados ou conexão virtual reside no projeto especificado pela regra.Se o conteúdo for movido para outro projeto, atualize a regra adequadamente.
    
    Para obter mais orientações para solucionar problemas, consulte [Gerenciar regras de roteamento](https://help.tableau.com/current/online/pt-br/routing_rules.htm)

**Clientes do Bridge estão sendo desconectados**

Esse problema pode acontecer se você implantar um grande número de clientes na mesma conta de serviços do Windows.Quando há mais de 10 clientes executados em uma conta de serviços do Windows, as medidas de segurança da conta podem fazer com que os clientes sejam desconectados.Para obter mais informações, consulte [Conta de serviços do Windows](https://help.tableau.com/current/online/pt-br/to_bridge_scale.htm#windows).

**Outros possíveis problemas de pool**

Ao tentar diagnosticar problemas relacionados ao pool, considere revisar os seguintes arquivos de registro para um cliente na máquina do cliente Bridge: _tabbridgeclijob\_<process\_id>_, _jprotocolserver\_<process\_id_\>, _stdout\_jprotocolserver\_<process\_id>_.Para obter mais informações, consulte [Alterar as configurações do cliente do Bridge](https://help.tableau.com/current/online/pt-br/to_sync_change_computer_site.htm#log-config).

**Adicionar um novo pool resulta em erro. Ocorreu um erro interno do sistema.**

Ocorre se a contagem total combinada de pools e regras de roteamento exceder o limite de 100.