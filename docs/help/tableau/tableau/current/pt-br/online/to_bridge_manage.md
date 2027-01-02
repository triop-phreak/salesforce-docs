---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a72ef03d0b760d9371d4859e92a2282cd9dc2c9ff9a60720bef0405806fe902e
title: Gerenciar Pools
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/to_bridge_manage.md
canonical_url: https://help.tableau.com/current/online/pt-br/to_bridge_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 29b75dd0c32e882266574d0de7399de3aa492bd42e3a80ae61dd5d403d446b79
description: Manage and monitor pooled Tableau Bridge clients.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Gerenciar Pools

Existem algumas maneiras de gerenciar os clientes agrupados do Bridge.

## Monitorar tarefas de atualização de dados

Você pode monitorar a atividade dos clientes usando uma combinação da página Trabalhos e das exibições integradas de administradores.

### Consultas em tempo real

Para monitorar a atividade de consulta em tempo real, você pode usar a exibição administrativa [Tráfego para as fontes de dados conectadas ao Bridge](https://help.tableau.com/current/online/pt-br/adminview_bridge_datasources.htm).

### Trabalhos de atualização

Para monitorar trabalhos de atualização, você pode usar os seguintes recursos:

- Página **Trabalhos**: a página Trabalhos pode mostrar os trabalhos de atualização do Bridge concluídos, em andamento, pendentes, cancelados e suspensos que usam agendas do atualização do Bridge.Para obter mais informações, consulte [Sobre os trabalhos de atualização do Bridge](https://help.tableau.com/current/online/pt-br/server_backgrounder_job_management.htm#bridge).
- Exibição administrativa **Tarefas em segundo plano para não extrações**: após a filtragem em Atualizar extrações por meio do Bridge, essa exibição administrativa mostra os trabalhos de atualização do Bridge que usam as agendas de atualização.Para obter mais informações, consulte [Tarefas em segundo plano para não extrações](https://help.tableau.com/current/online/pt-br/adminview_backgrnd_nonextract.htm).
- Exibição administrativa de **Extrações do Bridge**: essa exibição administrativa mostra os trabalhos de atualização do Bridge que usam agendas de atualização Bridge e agendas do Bridge herdado.Para obter mais informações sobre essa exibição, consulte [Extrações do Bridge](https://help.tableau.com/current/online/pt-br/adminview_bridge_extract.htm).
- **Crie uma fonte de dados ou exibição usando logs de cliente:** usando arquivos de registro JSON gerados por um cliente, crie suas próprias fontes de dados e exibições para monitorar trabalhos de atualização.Para obter mais informações, consulte a [Atualizar trabalhos por cliente](#json) na seção abaixo.

### Vários cenários de conexão

Para conexões de atualização de extração do Bridge que contêm fontes de dados integradas, é possível conectar-se a mais de um cliente Bridge, permitindo, portanto, que dados de diversas fontes sejam combinados e acessados como se fossem uma única fonte.Esse comportamento difere das fontes de dados publicadas.

Várias conexões de fontes de dados publicadas devem ser designadas a um cliente Bridge.Os mapeamentos de pool que possuem conexões conflitantes não são aceitos.

**Cenário 1**

Fonte de dados 1: fonte de dados inserida para Snowflake que tem conexão direta com uma fonte de dados por meio do Tableau Cloud.

Fonte de dados 2: fonte de dados publicada para Snowflake que tem uma conexão com bancos de dados locais da união de linhas.

**Mapeamento de pool**

- Para as fontes de dados incorporadas, não adicione o Snowflake ao Lista de permissões de rede privada.Edite o tipo de conexão na guia Conexões e defina o tipo de rede como Tableau Cloud.

**Observação**: você não precisa usar o Bridge se conseguir acessar os dados diretamente.

- Para as fontes de dados publicadas do Snowflake que têm conexões de união com bancos de dados locais, adicione a conexão ao arquivo Lista de permissões de rede privada, edite o tipo de conexão na guia Conexões e defina o tipo de rede como Rede privada.

**Cenário 2: _não aceito_**

- Fonte de dados publicada com duas conexões: a conexão um está atribuída ao pool1 e a conexão dois é atribuída a pool2.

Uma fonte de dados publicada compartilhada é roteada estritamente pelo próprio projeto.Portanto, diferentes pastas de trabalho localizadas em diferentes projetos que se conectam a ela não podem ser roteadas para diferentes pools.Para obter o roteamento separado entre pools distintos, publique uma cópia da fonte de dados diretamente no projeto de cada pasta de trabalho.Para obter mais detalhes, consulte a seção “Fontes de dados compartilhadas” em [Gerenciar regras de roteamento](https://help.tableau.com/current/online/pt-br/routing_rules.htm).

### Atualizar trabalhos por cliente

Como uma alternativa para monitorar trabalhos de atualização usando as exibições administrativas listadas acima, considere criar suas próprias fontes de dados e exibições para monitorar as atualizações realizadas por um cliente Bridge.Você pode fazer isso usando o Tableau Desktop para se conectar aos arquivos de registro JSON de um cliente na máquina em que o cliente está sendo executado.

**Observação:** os arquivos de registro JSON de um cliente não capturam atualizações para conexões virtuais.

Os arquivos de registro JSON são compostos por objetos, “k” e “v”.Os objetos “k” capturam trabalhos de atualização e os objetos “v” capturam detalhes de atualização.As atualizações e os detalhes incluem:

- Tipo de agenda – atualização do Bridge ou Bridge herdado
- Tipo e nome da fonte de dados
- Atualizar hora de início e término, duração, hora para fazer upload e publicar
- Erros

#### LiveQueryMetrics

Os clientes do Bridge registram a atividade de consulta em tempo real em arquivos de registro `LiveQueryMetrics` separados:

- Cada entrada de registro corresponde a uma única solicitação de consultas em tempo real e atualizações de extração de fonte de dados incorporada (EDS).
- As atualizações de extração de fonte de dados publicada (PDS) não aparecem aqui; são registradas exclusivamente em `ExtractRefreshMetrics`, e os campos entre esses dois tipos de registro não são mapeados um para um.
- A duração inclui o tempo que a solicitação passou aguardando na fila local do cliente do Bridge.
- `ProcessingTime` mede apenas o tempo de execução ativo após a solicitação sair da fila e ser executada.
- O campo `Timed-out` nunca é definido como true.
- Os identificadores de usuário e site são omitidos desses registros.

#### Etapa 1: antes de começar

Se você deseja criar uma exibição com base nos dados de um arquivo de registro, pode pular para a **Etapa 2**.

Se os dados de um cliente estiverem em vários arquivos de registro, você precisará unir os arquivos.Você pode criar um script para unir os arquivos de registro localmente ou usar o Tableau Desktop para realizar a união de linhas conforme descrito no procedimento a seguir.

**Observações:**

- O procedimento descrito abaixo pressupõe que você esteja executando o Tableau Desktop na mesma máquina do cliente.
- Se você estiver trabalhando com vários arquivos de log de clientes diferentes em um conjunto, além de unir vários arquivos de registros para um cliente, poderá unir os arquivos de registros de vários clientes para monitorar as atualizações em um conjunto.
- A conexão com arquivos JSON diretamente da criação na Web do Tableau Cloud não é compatível no momento.Para obter mais informações, consulte [Criadores: conectar a dados na Web](https://help.tableau.com/current/pro/desktop/pt-br/creator_connect.htm#open-the-connect-to-data-page).

#### Etapa 2: conectar aos registros JSON

Para criar uma fonte de dados e exibição, conecte-se aos arquivos de registro de um cliente usando o Tableau Desktop.

1. Inicie o Tableau Desktop e em Conectar, selecione o arquivo JSON.Faça o seguinte:
    
    1. Na caixa de diálogo Selecionar níveis de esquema, selecione o esquema de nível superior para incluir detalhes do objeto “k” e, opcionalmente, selecione o esquema de nível "v" para incluir detalhes do objeto "v" e clique em OK.
    2. Navegue até o arquivo de registro ao qual deseja se conectar (por exemplo, C:\\Users\\jsmith\\Documents\\Meu repositório do Tableau Bridge\\Logs), selecione-o e clique em Abrir.
2. (Opcional) Na página da fonte de dados, clique com o botão direito nos arquivos de registro e clique em Converter em união de linhas para configurar uma união de linhas.Faça o seguinte:
    
    1. Selecione a guia Curinga (automático).
    2. Ao lado de Pesquisar em, verifique se o caminho mostra a pasta de registro do cliente.
    3. Em Padrão de correspondência, insira ExtractRefreshMetrics\_\* e clique em OK.
3. Clique na guia da planilha para começar a análise e criar a sua exibição.
4. Quando terminar, publique a fonte de dados e exibição no Tableau Cloud separadamente.Para garantir que sua fonte de dados seja mantida atualizada, você pode configurar uma agenda do Bridge (herdado) para a fonte de dados após a publicação.

Esteja ciente de que as fontes de dados e visualizações que você cria podem mudar sem aviso porque novos arquivos de registro podem ser gerados, e arquivos de log antigos podem ser excluídos depois que certos limites específicos de registro forem atingidos.Para obter mais informações sobre esses limites e como ajustá-los, consulte [Alterar as configurações do cliente do Bridge](https://help.tableau.com/current/online/pt-br/to_sync_change_computer_site.htm).

## Gerenciar pools e clientes

Na seção Pooling, você pode ver até cinco tabelas de pooling e informações relacionadas ao cliente na implantação do Bridge.

**Sobre pools**

A primeira tabela consiste em clientes registrados no site, organizados pelos pools aos quais estão atribuídos.

![Caixa de diálogo Pooling com opção para adicionar novo pool e tabela com nome do pool, clientes no pool, clientes ativos e status do pool.](/tableau/current/pt-br/online/pt-br/Img/bridge_pools_extended.png)

A segunda tabela, Clientes não atribuídos, mostra os clientes não atribuídos a um pool.Na maioria dos casos, esses clientes precisam ser atribuídos a um pool antes que eles possam balancear a carga de consultas ao vivo e extrair trabalhos de atualização.Em outros casos, os clientes nesta tabela podem ser dedicados a atualizar as fontes de dados usando agendamentos Bridge (herdado).

![Uma tabela exibe clientes não atribuídos, incluindo nome do computador, proprietário, versão, status da conexão e data da última conexão.](/tableau/current/pt-br/online/pt-br/Img/bridge_pools_unassigned.png)

A terceira tabela, Pool padrão, mostra os clientes no pool padrão.Os clientes configurados para usar o pool antes do Bridge 2021.4 são incluídos neste pool por padrão.Como o domínio do pool padrão não pode ser configurado para acessar uma rede privada específica, recomendamos que você reduza seu escopo de acesso criando novos pools e mapeando-os para um domínio específico.

![Uma tabela Pool padrão exibe nomes de computadores, proprietários, versões, status de conexão e hora da última conexão.](/tableau/current/pt-br/online/pt-br/Img/bridge_pools_default.png)

Os clientes que você vê nas primeiras três tabelas podem indicar as seguintes informações:

- O nome do cliente, também conhecido como nome do computador, é o nome da máquina na qual o cliente está instalado e em execução.
- Nome do proprietário, que na maioria dos casos é um administrador do site.Este é o usuário que está autenticado (conectado) ao Tableau Cloud do cliente.
- O status do pool, aplica-se apenas à primeira tabela, pode indicar 1) se há clientes atribuídos ao pool, 2) os clientes estão conectados e disponíveis para lidar com tarefas de atualização de dados ou 3) o pool está offline porque todos os clientes do pool estão desconectados .
- Versão do cliente:
    
    - Um ícone de aviso (![Um quadrado amarelo com um ponto de exclamação.](/tableau/current/pt-br/online/pt-br/Img/bridge_settings_version_warning.png)) é exibido nesta coluna, quando o cliente não está executando a versão mais recente do Bridge.Embora não seja necessário, recomendamos enfaticamente a atualização para aproveitar as atualizações mais recentes de segurança e recursos.Para baixar a versão mais recente do Bridge, acesse a página [Downloads](https://www.tableau.com/pt-br/support/releases/bridge) no site do Tableau.
        
        **Observação:** o ícone de aviso só mostra quando há um cliente mais novo disponível para download.O ícone de aviso não é uma indicação de que há problemas com o cliente ou com as fontes de dados ou conexões virtuais relacionadas do Bridge.
- Status de conexão — Para obter mais informações, consulte o [Status de conexão do cliente](#status), abaixo.
- Último conectado — mostra o dia e a hora Tableau Cloud conseguiu acessar o cliente pela última vez.

#### Sobre as regras de roteamento

As regras de roteamento controlam qual pool atende a consultas em tempo real e atualizações de extração para um domínio e, opcionalmente, para um ou mais projetos.As regras de roteamento substituem a lista de permissões de rede privada.As entradas existentes da lista de permissões foram convertidas em regras Permitir que apontam para os mesmos pools.Gerencie-as em **Configurações** do site > **Regras de roteamento**.

#### Gerenciamento de regras de roteamento com pools

**Tipos de regras:**

- Uma regra Permitir envia o tráfego correspondente para um pool escolhido.
- Uma regra Bloquear impede totalmente que o Bridge roteie o tráfego correspondente.Uma regra Bloquear não recebe atribuição de pool e se aplica a todo o site (não é possível bloquear um domínio apenas para projetos específicos).

**Definição e exclusividade da regra:**

- Cada regra consiste em um domínio (ou endereço IP) e um conjunto opcional de projetos, incluindo subprojetos aninhados.Deixar o campo de projetos em branco corresponde a todos os projetos no site.
- Cada combinação de domínio e projeto deve ser exclusiva.Essa exclusividade permite que diferentes pools atendam ao mesmo domínio para diferentes projetos.
- Uma regra duplicada não pode ser salva, e um ícone de aviso é exibido na interface até que a combinação se torne exclusiva.

**Pré-requisitos do pool:**

- Antes de adicionar uma regra Permitir, certifique-se de que exista pelo menos um pool nomeado.O Pool padrão permanece disponível para retrocompatibilidade, mas o uso de pools nomeados é a abordagem recomendada.

**Exibir e organizar:**

- Use o menu suspenso **Exibir por** para agrupar regras por Regras de roteamento, Domínios, Pools ou Tipo de regra.
- Um aviso na coluna **Status** notifica sobre problemas de configuração (como um projeto referenciado que foi excluído).Edite a regra para resolver o problema.

**Escopo da avaliação:**

- O roteamento baseado em projeto avalia o projeto que contém a fonte de dados publicada ou a conexão virtual que está sendo consultada, não o projeto da pasta de trabalho ou do fluxo que a acessa.
- O conteúdo criado na Web tem correspondência apenas por domínio.

Para saber mais sobre etapas e detalhes, consulte [Gerenciar regras de roteamento](https://help.tableau.com/current/online/pt-br/routing_rules.htm).

## Status de conexão do cliente

Onde os clientes estão listados, os quadrados coloridos e os rótulos de status indicam a _disponibilidade_ do cliente para suportar tarefas de atualização de dados.

- Verde ou "Conectado": um estado verde ou Conectado indica que o cliente está conectado e _disponível_ para aceitar consultas em tempo real e atualizações de extração.
- Vermelho ou "Desconectado": um estado vermelho ou Desconectado pode indicar uma de algumas condições que colocaram o cliente em um estado desconectado.O cenário mais comum é se o cliente não estiver em execução ou não puder estabelecer comunicação com o Tableau Cloud após ser iniciado.É possível passar o cursor sobre o status para ver uma dica de ferramentas que descreve a condição.
    
    **Observações:** quando o cliente está em um estado desconectado, as consultas em tempo real podem ser interrompidas.Em casos como esse, as exibições que dependem de fontes de dados ou conexões virtuais com consultas em tempo real podem não ser exibidas corretamente até que o problema seja resolvido.

Os estados descritos acima refletem e correspondem ao status que você vê no cliente.

![Uma janela do Tableau Bridge exibe o status da conexão "Conectado", com opções para "Batters (TestV1)" e "Somente Mariners (Batters—TestV1)".](/tableau/current/pt-br/online/pt-br/Img/bridge_client_status.png)

### Verificações de integridade e geração de relatórios de status

- **Relatórios de status**: os clientes mais recentes do Bridge enviam uma atualização de status a cada 5 segundos, que o Tableau Cloud armazena em cache por 5 segundos.
- **Tempo limite da verificação de integridade**: se o cache expirar sem uma nova atualização, o Cloud aciona uma verificação com um tempo limite de 4 segundos.Caso o cliente não responda a tempo, o Cloud o marca como Desconectado.Nenhum dos valores é configurável.
- **Keep-alive do WebSocket**: o ping de 20 segundos do WebSocket apenas mantém a conexão aberta.Isso não serve como uma verificação de integridade.

#### Comportamento de clientes desconectados

- **Associação ao pool**: os clientes desconectados permanecem no pool, mas não recebem novas solicitações.
- **Recuperação automática**: os clientes retornam automaticamente quando se reconectam, relatam status ou respondem a uma verificação de status.
- **Atrasos na transferência de grandes resultados**: as respostas de status podem ser atrasadas enquanto um cliente envia grandes resultados (que são transmitidos por uma única conexão em blocos de 8 MB como solicitações separadas), acionando temporariamente um status Desconectado.

#### Renovação de conexão

- **Renovação periódica**: o Bridge renova a conexão WebSocket periodicamente.
- **Transição suave**: a conexão antiga é marcada como desconectada (não o próprio cliente).A conexão antiga continua processando as solicitações em andamento por até 2 horas, enquanto a nova conexão aceita imediatamente novas solicitações.