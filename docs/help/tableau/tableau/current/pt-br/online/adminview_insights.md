---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a556fc468c785b9fafddbb81dd74720d5ae46f376bb6c2fe0cfb384101b24f2
title: Usar as Informações administrativas para criar Exibições personalizadas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/adminview_insights.md
canonical_url: https://help.tableau.com/current/online/pt-br/adminview_insights.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 158ff72c6d7df5419b9afea57ba32fd37478cad72f59b31f413327c6a4e534a3
description: Use Admin Insights curated data sources and workbook to build custom views about your Tableau Cloud site.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Usar as Informações administrativas para criar Exibições personalizadas

Você pode obter mais visibilidade em sua implantação do Tableau Cloud usando Informações administrativas.

As Informações administrativas são um projeto exclusivo do Tableau Cloud preenchido previamente com fontes de dados cuidadosamente coletadas e uma pasta de trabalho criada previamente dos dados do seu site. Usando os recursos disponibilizados pelo projeto de Informações administrativas, é possível criar exibições personalizadas para ajudar a responder uma variedade de perguntas comuns sobre o site.

Por exemplo:

- Qual é a taxa de adoção do Tableau Cloud em minha organização?
- Quais são as tendências comuns em relação à implantação do site?
- Qual conteúdo é popular?
- O que os meus usuários estão fazendo?
- Como as licenças devem ser alocadas?

## Conectar a dados de Informações administrativas

Se você for um administrador de site ou alguém com acesso ao projeto Informações administrativas, poderá acessar as fontes de dados das Informações administrativas diretamente do Tableau Cloud usando a criação na Web ou por meio do Tableau Desktop.

**No Tableau Cloud**

1. Entre no Tableau Cloud e navegue até o projeto Informações administrativas.
2. Selecione Criar > Pasta de trabalho e selecione uma das fontes de dados para começar.

**No Tableau Desktop**

1. Abra o Tableau Desktop e, em Conectar, selecione Tableau Server.
    
    **Observação:** se ainda não estiver conectado no Tableau Cloud, no diálogo de logon do Tableau Server, clique no hiperlink do Tableau Cloud . Insira suas credenciais do Tableau Cloud e clique em Entrar.
2. Na caixa de pesquisa, digite o nome da fonte de dados que está procurando.
3. Selecione uma fonte de dados e clique em Conectar para começar a análise.

## Começar a criar exibições personalizadas

Conforme você pensa sobre como deseja abordar a análise das métricas de site e de usuário, leve em consideração algumas das seguintes perguntas que as organizações costumam fazer:

- Quais são as exibições ou fontes de dados mais populares?
- Quais são os usuários mais ativos (por exemplo, quem são os usuários avançados)?
- Quais são as tarefas mais comuns executadas no site?
- Quantas licenças estão sendo usadas?
- Quem não entra no site há mais de 90 dias?

### Explorar a pasta de trabalho pré-criada

Para ajudar a responder as perguntas anteriores (e mais), acesse a pasta de trabalho criada previamente, o Iniciador das Informações administrativas, para ver o tipo de informações que ela pode oferecer. A pasta de trabalho serve como um modelo para criar pastas de trabalho e painéis mais detalhados que abordam questões exclusivas relacionadas ao site ou à organização.

A partir de outubro de 2024, versões localizadas da pasta de trabalho Starter de Informações administrativas estarão disponíveis como aceleradores em [Troca de Tableau](https://help.tableau.com/current/online/pt-br/%3Chttps://exchange.tableau.com/search?q=admin insights inicial>).

![Um painel com dados sobre usuários, atividade de login, tráfego e adoção de modelos de administração.](/tableau/current/pt-br/online/pt-br/Img/insights_workbook.png)

**Foco:** atividade do site  
**Fonte de dados:** TS de usuários

Use esse painel para explorar a atividade de alto nível do site por função de usuário.

Esse painel mostra algumas das maneiras para analisar as métricas de registro e atividade do site. As Informações administrativas capturam até 90 dias de dados por padrão e até 365 dias com uma licença [Advanced Management](https://help.tableau.com/current/online/pt-br/itm_intro.htm). As datas da “Última publicação” e do “Último acesso” podem ser retroativas à data em que o site foi criado, exceto nestes campos:

- last\_datasource\_access\_date
- last\_datasource\_publish\_date
- last\_view\_access\_date
- last\_workbook\_publish\_date
- web\_authoring\_last\_access\_date

**Aproveite melhor este painel:**

- Altere o “Limiar de inatividade” (amarelo por padrão) usando o controle de parâmetro no canto superior direito.
- Crie ações de URL que podem enviar e-mail aos usuários com base no tipo de atividade. Por exemplo, envie um e-mail aos usuários quando eles não tiverem entrado no site, acessado conteúdo ou publicado conteúdo nos últimos 90 dias.
- Crie exibições adicionais para esse painel que comparam os últimos 90 dias (padrão) de atividade (logon, acesso ou publicação) com os últimos 30 dias, 60 dias e todos os dias.

**Foco:** inscrição e licenciamento de grupo  
**Fonte de dados:** grupos, eventos TS, usuários TS

O painel mostra a contagem de grupos e usuários agrupados no site. Use os filtros ou clique em uma linha ou marca na planilha Divisão de grupo para selecionar um grupo. Depois que um único grupo é selecionado, você pode ver os detalhes da inscrição e da licença.

O painel mostra o seguinte tipo de informação:

- Inscrição de grupo: quantos grupos e usuários agrupados estão no site
- Consumo de licença: a porcentagem de grupos que usam licenças no logon
- Funções no site e tipo de licença: quais usuários são membros do grupo e à qual função no site eles estão atribuídos

**Faça mais com este painel:** selecione um usuário na planilha de inscrição para enviar um e-mail a todos os membros do grupo.

**Foco:** atividade de logon  
**Conecta-se a:** eventos do TS (primário), usuários do TS (secundário)

Use este painel para explorar tendências na atividade de logon.

Usando o seletor “Selecionar eventos ou participantes distintos” à esquerda, é possível ver a atividade semanal, diária e por hora do site. Como existem duas fontes de dados por trás desse painel, você pode ver os logons de todos os usuários, não apenas usuários que têm atividade de logon recente.

**Aproveite melhor este painel:** duplicar o painel e mantenha apenas a “Análise dos usuários de logon”. Em seguida, altere o filtro na “Data do último logon” para null para ver uma lista de usuários que nunca entraram no site. Você também pode enviar um e-mail aos usuários, dependendo do tipo de ação que quer que eles realizem.

**Foco:** acesso e uso de conteúdo  
**Conecta-se a:** eventos do TS

Os painéis mostram o seguinte tipo de informações:

- Atividade de acesso à exibição: quando uma exibição foi acessada e por quem.
- Atividade de acesso à fonte de dados: quando 1) uma fonte de dados publicada foi conectada por meio da Criação na Web ou do Tableau Desktop ou 2) um usuário exibiu ou publicou uma pasta de trabalho que usa a fonte de dados publicada.
- Atividade de publicação da pasta de trabalho: quando uma pasta de trabalho foi publicada e por quem.
- Atividade de publicação da fonte de dados: quando uma fonte de dados publicada foi publicada e por quem.

**Aproveite melhor este painel:** usando o seletor “Nome do projeto” no canto superior direito, selecione um projeto para filtrar no site. Esse filtro afeta todas as planilhas no Iniciador das Informações administrativas.

**Foco:** uso de conteúdo e espaço em disco  
**Conecta-se a:** conteúdo do site, eventos TS

O painel mostra o seguinte tipo de informação:

- Uso de espaço em disco por atividade: quantidade de espaço usado por conteúdo obsoleto e conteúdo considerado ativo - conteúdo acessado no intervalo de tempo abaixo do limite obsoleto.
- Espaço utilizado por item: quantidade de espaço utilizado pelo conteúdo no site. O eixo x mostra o número de dias desde que o conteúdo foi visto pela última vez, enquanto o eixo y mostra o tamanho.
- Espaço usado por conteúdo obsoleto e não utilizado: quantidade total de espaço usado por conteúdo obsoleto e não utilizado. Você pode usar essas informações para determinar qual conteúdo é o mais obsoleto ou ocupa mais espaço.

**Aproveite melhor este painel:**

- Use o limite de inatividade para determinar por quanto tempo o conteúdo pode ficar sem uso antes de ser considerado obsoleto. A alteração desse valor filtra os itens de conteúdo que não atendem ao limite.
- Use o seletor de nome do projeto para filtrar o conteúdo por projeto. Esse filtro afeta todas as planilhas no Iniciador das Informações administrativas.
- Para manter um site limpo, remova o conteúdo que não está mais em uso. Se não tiver certeza, selecione um item para enviar por e-mail ao proprietário do conteúdo antes de excluí-lo.

**Foco:** propriedade do conteúdo e espaço em disco  
**Conecta-se a:** conteúdo do site, eventos TS

O painel mostra o seguinte tipo de informação:

- Capacidade do site: quantidade de espaço utilizado em relação à capacidade total do site.
- Uso de espaço por projeto: quantidade de espaço usado por projetos de nível superior. A seleção de um projeto filtra as outras planilhas para mostrar itens de conteúdo, tamanho e detalhes de propriedade.
- Uso de espaço por item: quantidade de espaço usado por itens de conteúdo, como pastas de trabalho, fontes de dados, fluxos e conexões virtuais.
- Uso de espaço por usuário: verifique quanto espaço os proprietários de conteúdo estão usando e identifique se algum grupo ou usuário está excedendo o espaço alocado.

**Aproveite melhor este painel:** 

- Use o seletor de nome do projeto para filtrar o conteúdo por projeto. Esse filtro afeta todas as planilhas no Iniciador das Informações administrativas.
- Selecione um item ou usuário para enviar um e-mail e esclarecer como o conteúdo é usado.

**Foco:** desempenho do painel  
**Conecta a:** tempos de carregamento da visualização

O painel mostra o seguinte tipo de informação:

- Métricas de sucesso: veja o tempo médio de carregamento do painel, o número total de solicitações e o número total de proprietários de conteúdo.
- Classificações de desempenho: os usuários podem definir limites de desempenho para ver qual porcentagem de painéis se enquadra em cada classificação. Usando classificações de desempenho, você pode identificar rapidamente o conteúdo que precisa de melhorias.
- Número de solicitações: os usuários podem filtrar pelo número de solicitações para ver o conteúdo mais popular. Compreender com que frequência o conteúdo é visualizado pode ajudar a priorizar correções de desempenho.
- Lista de conteúdo: veja a contagem e o tempo médio de carregamento para projetos, pastas de trabalho e exibições. Os usuários podem filtrar colunas por nome de item ou o painel inteiro por proprietário da pasta de trabalho.

**Aproveite melhor este painel:** 

- Use as classificações de desempenho para entender a integridade geral dos painéis. Para ver os painéis mais problemáticos, selecione a porcentagem mais baixa em cada classificação de desempenho para filtrar o conteúdo.
- Identifique problemas e tendências de desempenho ao longo do tempo. Para colaborar com proprietários de conteúdo em problemas de desempenho, focalize ou selecione as marcas na coluna Exibições para ver o nome de usuário.

### Explorar as fontes de dados

Você pode se conectar às fontes de dados de Informações administrativas do Tableau Cloud e do Tableau Desktop. Conectar-se diretamente às fontes de dados permite que você explore os dados e crie painéis ou pastas de trabalho específicos para sua organização. Para obter mais informações sobre como conectar, consulte [Conectar aos dados de Informações administrativas](#connect) neste tópico.

A tabela a seguir fornece uma visão geral de cada fonte de dados.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col></colgroup><tbody><tr><th>Fonte de dados</th><th>Descrição</th></tr><tr><td><a href="https://help.tableau.com/current/online/pt-br/adminview_insights_events.htm">Eventos do TS</a></td><td>Os Eventos do TS funcionam como uma fonte primária de dados de auditoria. Contêm dados sobre os vários eventos que acontecem no site, incluindo logons, publicações e exibições acessadas.</td></tr><tr><td><a href="https://help.tableau.com/current/online/pt-br/adminview_insights_users.htm">Usuários do TS</a></td><td>Usuários do TS contém dados sobre usuários, como licenças restantes, funções no site e pastas de trabalho de propriedade de um usuário. Também inclui ativação do produto e dados de uso para <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Prep, criação na Web e recursos específicos da função no site.</td></tr><tr><td><a href="https://help.tableau.com/current/online/pt-br/adminview_insights_groups.htm">Grupos</a></td><td>A fonte de dados Grupos identifica a associação de grupos de usuários no site.</td></tr><tr><td><a href="https://help.tableau.com/current/online/pt-br/adminview_insights_site_content.htm">Conteúdo do site</a></td><td>A fonte de dados Conteúdo do site fornece informações essenciais de governança sobre os ativos no seu site, como projetos, pastas de trabalho, fluxos e visualizações. Ele também inclui informações do Tableau Pulse.</td></tr><tr><td><a href="https://help.tableau.com/current/online/pt-br/adminview_insights_viz_load_times.htm">Tempos de carregamento da visualização</a></td><td>Os tempos de carregamento de visualização contém informações sobre o tempo de carregamento das visualizações no seu site, ajudando os autores de conteúdo a entender a experiência do usuário ao carregar as exibições.</td></tr><tr><td><a href="https://help.tableau.com/current/online/pt-br/adminview_insights_job_performance.htm">Desempenho do trabalho</a></td><td>Desempenho do trabalho contém eventos e informações de tempo de execução para trabalhos em segundo plano no site, como atualizações de extração e execuções de fluxo. Ele também inclui dados de atualização do Tableau Bridge, como nome do cliente Bridge, dados de pool e horários de início e conclusão da atualização.</td></tr><tr><td><a href="https://help.tableau.com/current/online/pt-br/adminview_insights_permissions.htm">Permissões</a></td><td>As permissões contém as permissões efetivas para todos os usuários e conteúdo do site. Os administradores de site podem usar a fonte de dados para identificar lacunas na segurança das permissões e garantir que apenas os usuários apropriados possam acessar os itens de conteúdo.</td></tr><tr><td><a href="https://help.tableau.com/current/online/pt-br/adminview_insights_subscriptions.htm">Assinaturas</a></td><td>A fonte de dados de Assinaturas fornece detalhes sobre assinaturas no site, incluindo o nome do criador e destinatário, item de conteúdo, status do trabalho e agendas. Ele também inclui informações do Tableau Pulse.</td></tr><tr><td><a href="https://help.tableau.com/current/online/pt-br/adminview_insights_tokens.htm">Tokens</a></td><td>Tokens contêm informações sobre tokens de usuário ativos e não expirados no site, incluindo tokens de acesso pessoal (PATs), tokens de atualização e tokens OAuth. Os administradores do site podem monitorar o uso e a expiração dos tokens por meio da fonte de dados, alternando os tokens essenciais conforme necessário.</td></tr></tbody></table>

## Outros artigos nesta seção