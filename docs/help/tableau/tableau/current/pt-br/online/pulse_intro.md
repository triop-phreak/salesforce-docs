---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0716d08557c7802702cf641cbb980f7338ce9716ac2261305a183c338ec7fbd4
title: Notas de versão do Tableau Pulse
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/pulse_intro.md
canonical_url: https://help.tableau.com/current/online/pt-br/pulse_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: acfdba1ab0146dcbdbf9a8026400e592155ce01b786c907ab36cc8640badde49
description: Release notes for Tableau Pulse.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Notas de versão do Tableau Pulse

Saiba as novidades das versões recentes do Tableau Pulse.Para obter informações gerais sobre o Tableau Pulse, consulte [Sobre o Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_about.htm).As notas de versão nesta página são específicas para Tableau Pulse.Para outros recursos no Tableau Cloud, consulte [Notas de versão do Tableau Cloud](https://help.tableau.com/current/online/pt-br/whatsnew_online.htm).

## Notas de versão

### Adicionado em 23 de outubro de 2026

#### Perguntar ao Tableau Agent no Pulse sobre qualquer data em seus dados (requer Tableau+ ou Experimente a IA)

Quer você pergunte sobre três dias ou três anos atrás, o Tableau Agent no Pulse filtra os dados para responder à sua pergunta sem a necessidade de um calendário ou uma comparação personalizada.É possível explorar qualquer data que exista em sua fonte de dados e qualquer data de comparação.Anteriormente, era possível perguntar apenas sobre os períodos até a data, os períodos completos e as janelas móveis que estão disponíveis como filtros de métrica.

O Tableau Agent no Pulse usa informações pré-computadas para responder às suas perguntas sobre essas datas, garantindo que as informações se baseiam na mesma análise estatística que embasa outras informações do Tableau Pulse.No entanto, o Tableau Agent no Pulse vincula a uma fonte de métrica para uma informação somente se uma métrica puder ser gerada para esse período, o que é possível se o período se alinhar aos filtros disponíveis de período até a data, período completo ou janela móvel.

Para saber como acessar o Tableau Agent no Pulse, consulte [Fazer perguntas com o Tableau Agent no Pulse](https://help.tableau.com/current/online/pt-br/pulse_ask_discover_qa.htm#quick-query).

![Tableau Agent no Pulse comparando a participação de mercado de agosto e setembro com junho e julho](/tableau/current/pt-br/online/pt-br/Img/pulse_agent_specific_time_period.png)

### Adicionado em 8 de outubro de 2026

#### Adicionar links aos membros da dimensão de uma métrica

Ajude os visualizadores de métricas a obter mais informações ou tomar uma ação adicionando links aos gráficos de barras de detalhamento e de informações para métricas.Você adiciona links às dimensões exibidas nesses gráficos como parte da etapa Insights ao criar ou editar uma definição de métrica.Os links que você define podem incluir dimensões como variáveis para criar links dinâmicos específicos para membros individuais da dimensão.Por exemplo, se você tiver fluxos de trabalho exclusivos para diferentes territórios de produtos, poderá inserir uma variável para enviar visualizadores de métricas ao fluxo de trabalho correto para cada território.Para obter mais informações, consulte [Adicionar links de dimensão](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#dimension-links).

Ao focalizar uma barra em um gráfico, é possível ver se esse membro da dimensão tem links associados.Clique na barra para acessar os links.Se um membro da dimensão não tiver links, clicar na barra leva você a uma métrica filtrada para esse membro da dimensão.Se um membro da dimensão tiver links, uma opção aparece acima dos links para acessar a métrica filtrada.

![Um link para o feedback do CSAT no membro Burger para a dimensão Categoria do menu](/tableau/current/pt-br/online/pt-br/Img/pulse_insight_link.png)

#### Obter uma visão completa de suas métricas no Slack

Você não precisa sair do Slack para investigar e colaborar com métricas.Agora, ao compartilhar um link de métrica no Slack, esse link é aberto para mostrar a métrica completa, incluindo as principais informações e quaisquer alertas.Clique na métrica para abrir mais detalhes e o histórico de conversas.Na guia Conversas, você vê todos os tópicos públicos em que o link da métrica foi compartilhado, mantendo-se atualizado e tornando as discussões sobre os dados transparentes para todos na sua organização.Para obter mais informações, consulte [Compartilhar métricas no Slack](https://help.tableau.com/current/online/pt-br/pulse_explore_metrics.htm#slack-share).

![A métrica Participação de mercado aberta no Slack com o painel de detalhes aberto para mostrar os filtros, valor, comparação, status, alertas e informações](/tableau/current/pt-br/online/pt-br/Img/pulse_slack_unfurling.png)

### Adicionado em 26 de agosto de 2026

#### Receber resumos e alertas de métricas no Microsoft Teams

O Tableau Pulse ajuda a monitorar seus dados no fluxo de trabalho.Agora, é possível receber atualizações importantes sobre suas métricas no Microsoft Teams.Os resumos e alertas do Tableau Pulse aparecem em suas mensagens, então, não é necessário abrir o aplicativo para ver o desempenho de suas métricas.Para saber mais sobre o aplicativo Tableau para Microsoft Teams, consulte [Acessar o conteúdo do Tableau no Microsoft 365](https://help.tableau.com/current/online/pt-br/teams_explore.htm).

![Resumo do Tableau Pulse enviado como uma mensagem do Microsoft Teams com 3 métricas de vendas](/tableau/current/pt-br/online/pt-br/Img/pulse_teams_digest.png)

Para receber resumos e alertas no Microsoft Teams, é necessário usar o aplicativo Tableau pelo menos uma vez e seguir pelo menos uma métrica.Esses resumos são entregues de acordo com as preferências definidas no site do Tableau Pulse.Se quiser receber resumos em uma frequência diferente, receber apenas as métricas favoritas em resumos ou desativar alertas para métricas específicas, selecione Gerenciar resumo para acessar o site do Tableau Pulse e atualizar suas preferências.Para obter mais informações, consulte [Gerenciar o resumo do Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_explore_metrics.htm#manage-digest) e [Desativar alertas de uma métrica](https://help.tableau.com/current/online/pt-br/pulse_alerts.htm#turn-off).

#### Organizar métricas com marcas

Agora, é possível adicionar até 10 marcas a uma definição de métrica quando você configura a definição principal.Para saber como, consulte [Configurar a definição principal](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#create).As marcas adicionadas aparecem na definição e nas métricas baseadas nessa definição.Com essas marcas, é possível classificar métricas e filtrar definições de métricas.

Para classificar as métricas, na guia Seguindo na página inicial do Tableau Pulse, selecione o menu Classificar por e, em seguida, selecione Marcas.

![Métricas na página inicial do Tableau Pulse classificadas pela marca Líderes de vendas](/tableau/current/pt-br/online/pt-br/Img/pulse_sort_tags.png)

As marcas também aparecem como filtros na guia Procurar métricas na página inicial do Tableau Pulse.Para filtrar definições de métricas por marca, selecione uma das marcas acima da lista de definições.

![Uma lista de definições de métricas filtradas pela marca Líderes de vendas](/tableau/current/pt-br/online/pt-br/Img/pulse_browse_tags.png)

#### Perguntar ao Tableau Agent no Pulse sobre os membros da dimensão superiores ou inferiores (é necessário usar o Tableau+ ou Experimente a IA)

Quer saber quais produtos estão vendendo mais ou quais contas estão com problemas?Pergunte ao Tableau Agent no Pulse sobre os colaboradores principais ou secundários, detratores ou fatores de uma dimensão.Se houver metas ou limites que possam ser divididos para essa dimensão, você poderá perguntar como está o desempenho dos membros da dimensão em relação à meta ou ao limite.

Por padrão, o Tableau Agent no Pulse relatará os 7 membros da dimensão superiores ou inferiores se o número não for especificado.Para saber mais sobre até 50 membros da dimensão, especifique o número na pergunta.Para saber como acessar o Tableau Agent no Pulse, consulte [Fazer perguntas com o Tableau Agent no Pulse](https://help.tableau.com/current/online/pt-br/pulse_ask_discover_qa.htm#quick-query).

![Um gráfico de barras que mostra os 20 principais representantes de vendas por participação de mercado](/tableau/current/pt-br/online/pt-br/Img/pulse_discover_top_n.png)

#### Iniciar uma conversa com o Tableau Agent no Pulse a partir de um resumo de e-mail (é necessário o Tableau+ ou Experimente a IA)

Investigue as métricas em seu resumo de e-mail selecionando as perguntas que aparecem ao lado dos nomes dos grupos de métricas.Essas perguntas abrem o Tableau Agent no Pulse, onde é possível continuar a conversa para descobrir informações adicionais sobre esse grupo de métricas.Para que essas perguntas apareçam no seu resumo de e-mail, suas métricas devem ser classificadas por fonte de dados ou definição de métrica.

![Um resumo por e-mail com a pergunta O que está impulsionando essas alterações?Pergunte ao Tableau Agent no Pulse.](/tableau/current/pt-br/online/pt-br/Img/tableau_email_digest_hook.png)

### Adicionado em 2 de julho de 2026

#### Veja suas métricas no modo escuro

O Tableau Pulse agora usa o tema que você definiu para o Tableau Cloud.Você pode definir seu tema na página de configurações da sua conta do Tableau Cloud.

1. Para definir seu tema, acesse a página inicial do Tableau Cloud.Se você estiver visualizando o Tableau Pulse, para navegar de volta para o Tableau Cloud, selecione o ícone de seta ao lado do título do Tableau Pulse no cabeçalho.
2. Selecione o ícone do seu perfil no canto superior direito.
3. Selecione Minhas configurações de conta.
4. Em Acessibilidade, para o Tema, selecione Escuro.
5. Selecione Salvar alterações.

![A página inicial do Tableau Pulse mostrando métricas no modo escuro](/tableau/current/pt-br/online/pt-br/Img/pulse_dark_mode.png)

#### Obter respostas melhores com um Tableau Agent no Pulse atualizado (Enhanced Q&A)

O Tableau Agent no Pulse (anteriormente conhecido como Enhanced Q&A ou Descubra mais) agora é alimentado pelo GPT-5.2.Esse grande modelo de linguagem atualizado permite que o Tableau Agent no Pulse lide com dados mais complexos com maior precisão ao responder às suas perguntas.Para obter mais informações sobre o Tableau Agent no Pulse, consulte [Faça perguntas e descubra informações no Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_ask_discover_qa.htm).

O modelo GPT-5.2 foi selecionado porque é o mais adequado para fornecer respostas confiáveis para o Tableau Agent no Pulse.Observe que esse modelo não analisa seus dados.Em vez disso, ele se baseia em informações pré-calculadas baseadas na análise estatística feita pelo Tableau para responder a perguntas sobre suas métricas.

#### Descobrir quem editou uma definição de métrica

O novo rótulo Última modificação feita por mostra o usuário que editou mais recentemente uma definição de métrica.Esse rótulo aparece na guia Procurar métricas na página inicial, na página que lista métricas com base em uma definição e nas informações de metadados de uma métrica.

![Coluna de última modificação na lista de definições de métricas](/tableau/current/pt-br/online/pt-br/Img/pulse_last_modified_browse.png)

![Listagem de última modificação nos metadados de detalhes métricos](/tableau/current/pt-br/online/pt-br/Img/pulse_last_modified_details.png)

### Adicionado em 18 de junho de 2026

#### Experimente o Tableau Agent no Pulse (Enhanced Q&A) gratuitamente no seu site do Tableau existente

Se você for um administrador de site do Tableau, poderá ativar uma avaliação do Tableau Agent no Pulse (Enhanced Q&A) com a configuração do site Experimente a IA.Experimentar a IA é a única maneira de testar os recursos de IA em um site do Tableau existente.Iniciar a avaliação é algo tão simples quanto ativar a configuração no Tableau Cloud, sem a necessidade de configuração da organização do Salesforce.A avaliação tem duração de 60 dias, e você pode limitar o acesso ao Tableau Agent no Pulse (Enhanced Q&A) a grupos de usuários específicos ou disponibilizá-lo para todos os usuários em um site.Para saber mais, consulte [Experimentar o Tableau Agent no Pulse](https://help.tableau.com/current/online/pt-br/tableau_gai_trial.htm).

#### Limitar o acesso ao Tableau Agent no Pulse (Enhanced Q&A)

Como administrador de site do Tableau, quando você ativa o Tableau Agent no Pulse (Enhanced Q&A), é possível limitar o acesso a grupos de usuários específicos.Essa configuração facilita para um subconjunto de usuários explorar o Tableau Agent no Pulse antes de torná-lo acessível a todos os usuários em um site.Para saber como ajustar as configurações do site, consulte [Ativar o Tableau Agent no Pulse](https://help.tableau.com/current/online/pt-br/pulse_set_up.htm#tableau-enhancedQA-discover).

**Observação:** o Enhanced Q&A (Discover) foi renomeado para Tableau Agent no Pulse.A funcionalidade permanece a mesma.Apenas o nome foi alterado.Você verá a mudança do nome nas próximas versões.

### Adicionado em 4 de junho de 2026

#### Crie métricas pontuais para rastrear instantâneos dos seus dados

A nova configuração de temporalidade em uma definição de métrica tem duas opções: ao longo do tempo e o ponto no tempo mais recente.Essa configuração de temporalidade controla se um valor de métrica é cumulativo durante todo o período ou um instantâneo dos dados na data mais recente.Para saber mais sobre como configurar a definição de métrica principal, consulte [Definir o valor da métrica](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#Define).

![Configuração de temporalidade na definição da métrica principal](/tableau/current/pt-br/online/pt-br/Img/pulse_point_in_time_setting.png)

Quando você define a temporalidade para o último ponto no tempo, o valor da métrica é a agregação dos dados na última data do período.Quando os pontos no gráfico métrico representam mais de um único dia, o valor de cada ponto no gráfico é o mais recente no período representado pelo ponto.Essa configuração é útil para dados em que um valor de métrica cumulativo para todo o período de tempo não faz sentido, como dados de inventário.Um selo “Último ponto no tempo” aparece em métricas desse tipo.

![Selo de ponto no tempo na página de detalhes da métrica](/tableau/current/pt-br/online/pt-br/Img/pulse_point_in_time_badge.png)

Ao longo do tempo é a temporalidade padrão.O valor para métricas com temporalidade extra é cumulativo para todo o período, e cada ponto em um gráfico de métrica não cumulativo é o valor agregado para o período coberto por esse ponto.Antes da introdução da configuração de temporalidade, todas as métricas eram da temporalidade ao longo do tempo, a menos que você usasse o editor avançado para calcular uma métrica de ponto no tempo.

### Adicionado em 14 de abril de 2026

#### Monitorar métricas de Pulse em sua tela inicial

Para ficar mais atento às suas métricas de Pulse favoritas, adicione o widget Tableau à tela inicial.Para que o widget mostre métricas Pulse, você precisará adicionar métricas como favoritas e ajustar as configurações do aplicativo para que o widget possa acessar seus dados.Para saber como definir configurações e selecionar métricas para o widget, consulte [Configurar o widget do Tableau para mostrar métricas em sua tela inicial](https://help.tableau.com/current/mobile/mobile-user/pt-br/tableau_mobile_interact.htm#widget).

![Widget mostrando métricas de tempo de conversa e espera](/tableau/current/pt-br/online/pt-br/Img/pulse_mobile_widget.png)

### Adicionado em 26 de março de 2026

#### Filtrar métricas Pulse em painéis

O objeto Pulse permite adicionar métricas a painéis juntamente com visualizações.Agora é possível configurar o objeto Pulse para que ele responda quando você selecionar um filtro de entrada no painel.Para que o objeto Pulse responda a um filtro, o filtro deve ser uma dimensão da mesma fonte de dados à qual a definição de métrica se conecta, e essa dimensão deve ser um filtro de métrica ajustável na definição de métrica.Para obter informações sobre a configuração do objeto Pulse e sobre como os filtros funcionam com o objeto Pulse, consulte [Adicionar métricas a um painel](https://help.tableau.com/current/online/pt-br/pulse_dashboard.htm#dashboard-object).

![Opção de filtro de objeto do painel do Pulse](/tableau/current/pt-br/online/pt-br/Img/pulse_dashboard_object_filters.png)

#### Ver métricas Pulse na assinatura do painel e exportar imagens

Se você receber uma assinatura de painel que contenha uma imagem ou se exportar uma imagem de um painel, as métricas Pulse agora estão inclusas na imagem do painel.Observe que as exportações de painéis para PDF e PowerPoint ainda não oferecem suporte a métricas Pulse.Para saber mais sobre como assinar um painel de controle, consulte [Criar uma assinatura para uma exibição ou pasta de trabalho](https://help.tableau.com/current/online/pt-br/subscribe_user.htm).

![Métricas Pulse de vendas em uma imagem de assinatura por e-mail](/tableau/current/pt-br/online/pt-br/Img/pulse_dashboard_subscription.png)

### Adicionado em 12 de março de 2026

#### Obter uma visão geral de suas métricas com resumos simplificados de e-mail

Os resumos de e-mail do Tableau Pulse têm um novo layout que ajuda você a atualizar rapidamente suas métricas.O design compacto exibe na tela informações essenciais sobre mais métricas.Para garantir que você receba os resumos de e-mail, consulte [Gerenciar o resumo do Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_explore_metrics.htm#manage-digest).

![Uma lista compacta de métricas em um resumo de e-mail](/tableau/current/pt-br/online/pt-br/Img/pulse_digest_redesign.png)

#### Entender as informações do Enhanced Q&A com visualizações embutidas (edição de licença necessária do Tableau+)

Quando o Enhanced Q&A responde à sua pergunta, fornece um resumo de informações com citações para cada fonte de informações.Esse resumo de informações agora é ilustrado com uma visualização embutida da fonte de informações mais crítica.Anteriormente, você precisava clicar em cada citação para ver a fonte de informações.Se houver várias fontes de informações, você ainda poderá clicar nos números de citação para ver as outras fontes de informações e suas visualizações.Para obter informações sobre como usar o Enhanced Q&A, consulte [Explorar grupos de métricas com o Tableau Agent no Pulse](https://help.tableau.com/current/online/pt-br/pulse_ask_discover_qa.htm#Explore).

![Um gráfico de barras embutido que fornece informações sobre a receita total](/tableau/current/pt-br/online/pt-br/Img/pulse_inline_viz.png)

### Adicionado em 6 de fevereiro de 2026

#### Acessar seus dados facilmente na página inicial do Tableau Pulse (edição de licença necessária do Tableau+)

O novo botão Descubra mais com IA na página inicial do Tableau Pulse fornece acesso rápido à experiência do Enhanced Q&A.O Enhanced Q&A, também conhecido Descubra mais, é uma maneira conversacional baseada em IA para investigar seus dados.Faça uma pergunta usando linguagem natural, e o Enhanced Q&A analisará as métricas em um grupo para descobrir informações.Para que o botão Analisar com IA apareça na página inicial, suas métricas devem ser classificadas por fonte de dados ou definição.Para obter mais informações sobre o Enhanced Q&A, consulte [Explorar grupos de métricas com o Tableau Agent no Pulse](https://help.tableau.com/current/online/pt-br/pulse_ask_discover_qa.htm#Explore).

![Botão Analisar com IA acima de um grupo de métricas](/tableau/current/pt-br/online/pt-br/Img/pulse_discover_quick_query.png)

### Adicionado em 29 de janeiro de 2026

#### Desativar alertas de uma métrica

Você recebe um alerta quando uma métrica que você está seguindo cruza um intervalo de limite desfavorável ou tem uma nova tendência desfavorável.Se você não quiser receber alertas de uma métrica específica, desative-os para essa métrica.Para desativar os alertas, selecione o menu de ações (⋮ ou ⋯) dessa métrica e, em seguida, selecione Desativar alertas.

![Opção de menu Desativar alertas de uma métrica](/tableau/current/pt-br/online/pt-br/Img/pulse_turn_off_alert.png)

Para ver uma lista das métricas para as quais você desativou os alertas, selecione o ícone do usuário no canto superior direito de qualquer página do Tableau Pulse.Selecione Preferências e, em seguida, selecione a guia Alertas.Se você quiser receber alertas novamente, clique em uma métrica dessa lista para abri-la, selecione o menu de ações e, em seguida, selecione Ativar alertas.

![Lista de métricas com alertas desativados](/tableau/current/pt-br/online/pt-br/Img/pulse_alert_preferences.png)

#### Dar um nome personalizado à meta ou ao limite

Se o rótulo padrão de “meta” ou “limite” não representar os dados da sua organização, você poderá inserir um rótulo personalizado para ser exibido aos visualizadores de métricas.Você pode definir um rótulo personalizado para metas e limites de fontes de dados e metas e limites manuais.Para obter informações sobre como definir metas e limites, consulte [Configurar limites e metas de fonte de dados](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#ds-goal) e [Definição de limites e metas manuais com o Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_goals.htm).

![Opção de rótulo de meta personalizado](/tableau/current/pt-br/online/pt-br/Img/pulse_custom_goal_label.png)

Esse rótulo personalizado aparece no indicador de progresso de meta ou limite, no gráfico de métricas e nas informações.Por exemplo, uma meta com o rótulo personalizado “meta” indica o valor da meta atingida.

![O rótulo personalizado mostra o valor de indicador de meta atingida](/tableau/current/pt-br/online/pt-br/Img/pulse_custom_goal_progress.png)

#### Saber mais sobre métricas correlacionadas com o Enhanced Q&A (edição de licença necessária do Tableau+)

Agora, você pode perguntar ao Enhanced Q&A sobre semelhanças entre as métricas.O Enhanced Q&A fornece informações sobre a força e a direção da correlação e se ela é positiva ou negativa.Para acessar Enhanced Q&A, selecione o botão Perguntar em uma métrica e selecione uma pergunta de Enhanced Q&A.Ou, na página inicial do Pulse, selecione uma das perguntas de Enhanced Q&A para um grupo de métricas.

![O resumo de informações de métricas correlacionadas mostra o relacionamento entre COGS e o preço unitário do material](/tableau/current/pt-br/online/pt-br/Img/pulse_discover_correlation.png)

O Enhanced Q&A procura correlações somente em definições de métricas que tenham candidatos de correlação identificados.Para que o Enhanced Q&A explique uma correlação, o coeficiente de correlação deve ser de pelo menos 0,7 e a correlação deve ocorrer dentro do período de tempo específico sobre o qual você pergunta.Para obter informações sobre como configurar candidatos de correlação, consulte [Configurar informações](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#configure-insights).

### Adicionado em 8 de janeiro de 2026

#### Monitorar se uma métrica está no caminho certo para atingir sua meta (edição de licença Tableau+ necessária)

Para métricas que têm uma meta definida, agora você pode ver se a métrica deve atingir sua meta até o final do período atual.O status dentro ou fora do caminho de uma métrica aparece ao lado do progresso da meta, e a linha de previsão no gráfico fica verde ou vermelha para refletir esse status.Se você não quiser que essas informações apareçam em uma métrica, desative o tipo de informações do ritmo para atingir a meta na definição da métrica.Para obter mais informações, consulte [Configurar informações](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#configure-insights).

![As informações do ritmo para atingir a meta mostram que a meta está dentro do planejado para o trimestre](/tableau/current/pt-br/online/pt-br/Img/pulse_pace_to_goal.png)

#### Acompanhar suas métricas favoritas

Se houver métricas importantes que você deseja monitorar, selecione o ícone de estrela para adicioná-las às suas favoritas.Para adicionar uma métrica como favorita, você deve segui-la.

![Ícone de estrela favorita em uma métrica](/tableau/current/pt-br/online/pt-br/Img/pulse_favorite_metric.png)

É possível filtrar as métricas que aparecem na página inicial do Tableau Pulse para que você veja apenas as favoritas.Você também pode ajustar suas preferências de resumo para mostrar apenas as métricas favoritas nos resumos de e-mail e Slack.Observe que, se você definir seus resumos para mostrar apenas as favoritas, ainda receberá alertas para todas as métricas que seguir.Para obter informações sobre como definir suas preferências de resumo, consulte [Gerenciar o resumo do Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_explore_metrics.htm#manage-digest).

![Filtrar por tudo ou opções de métricas favoritas](/tableau/current/pt-br/online/pt-br/Img/pulse_favorite_filter.png)

### Adicionado em 18 de dezembro de 2025

#### Validar o calendário personalizado

Quando você configura um calendário personalizado como parte de uma definição de métrica, o Tableau Pulse valida os dados para garantir que estejam no formato correto.Se o seu calendário personalizado não passar nesta validação, você verá uma mensagem de erro que o ajuda a solucionar problemas do calendário.O erro exibido é o primeiro erro que o Tableau Pulse encontra.Para entender como o Tableau Pulse valida os campos em seu calendário personalizado, consulte [Requisitos para calendários personalizados](https://help.tableau.com/current/online/pt-br/pulse_data_source_requirements.htm#ds-requirement-calendar).

![Mensagem de erro de calendário personalizado para o mês já em uso](/tableau/current/pt-br/online/pt-br/Img/pulse_custom_calendar_validation.png)

### Adicionado em 20 de novembro de 2025

#### Receber notificações móveis para alterações importantes em suas métricas

O Tableau Mobile agora envia alertas como notificações por push ao detectar alterações desfavoráveis nas métricas que você segue.Esses alertas ocorrem quando uma métrica cruza um intervalo de limite desfavorável e quando uma nova tendência desfavorável é detectada.Toque em um alerta para saber mais sobre essas alterações nos seus dados.

![Notificação móvel para tendência desfavorável](/tableau/current/pt-br/online/pt-br/Img/pulse_mobile_push_notification.png)

Para receber notificações por push, ative as notificações para o aplicativo Tableau em seu dispositivo.Você receberá essas notificações mesmo se o aplicativo Tableau Mobile estiver fechado, desde que tenha as notificações ativadas.Se você tiver um dispositivo Android, ao instalar o aplicativo Tableau, essas notificações serão desativadas por padrão.

##### Ativar notificações no Android

1. No seu dispositivo Android, navegue até Configurações > Notificações > Notificações do aplicativo.
2. No menu, selecione Todos os aplicativos.
3. Selecione Tableau.
4. Nas categorias de notificação, selecione Mostrar categorias não utilizadas.
5. Selecione Outro.
6. Verifique se a opção Tableau Pulse está ativada.

##### Ativar notificações no iOS

1. No dispositivo iOS, navegue até Configurações > Notificações.
2. Selecione Tableau.
3. Verifique se a opção Permitir notificações está ativada.

#### Obter informações de Enhanced Q&A sobre metas e limites (edição de licença Tableau+ obrigatória)

Se uma métrica tiver uma meta ou um limite, o Enhanced Q&A terá esse contexto e fornecerá informações sobre o desempenho dos dados em relação à meta ou ao limite.Para acessar Enhanced Q&A, selecione o botão Perguntar em uma métrica e selecione uma pergunta de Enhanced Q&A.Ou, na página inicial do Tableau Pulse, selecione uma das perguntas de Enhanced Q&A para um grupo de métricas.

![Informações sobre a probabilidade de atingir a meta](/tableau/current/pt-br/online/pt-br/Img/pulse_discover_goal.png)

#### Verificar metas e limites na página inicial do Tableau Pulse

Os cartões de métricas mostrados na guia Seguindo da página inicial agora mostram informações de meta e limite.Rapidamente, você pode ver o desempenho de todas as suas métricas em comparação com o período anterior e em relação a metas ou limites.

![Meta para o trimestre exibida no cartão de métrica](/tableau/current/pt-br/online/pt-br/Img/pulse_home_card_goal.png)

#### Acessar a fonte de dados conectada de uma métrica

As métricas e as definições de métricas agora vinculam-se à fonte de dados à qual estão conectadas, permitindo que você abra facilmente essa fonte de dados no Tableau Cloud.

- Em uma definição de métrica, vá para a etapa de definição principal e selecione o nome da fonte de dados.
    
    ![Link para uma fonte de dados na métrica de definição](/tableau/current/pt-br/online/pt-br/Img/pulse_definition_data_source_link.png)
- Em uma métrica, selecione o ícone de informações para ver os metadados da métrica e, em seguida, selecione o nome da fonte de dados.
    
    ![Link com uma fonte de dados na métrica](/tableau/current/pt-br/online/pt-br/Img/pulse_metric_data_source_link.png)

### Adicionado em 6 de novembro de 2025

#### Ver uma legenda descritiva nos gráficos

O gráfico de visão geral de uma métrica agora mostra uma legenda que rotula cada um dos elementos no gráfico.A legenda ajuda a entender quais dados no gráfico estão completos, quais ainda estão em andamento e quais são uma previsão, bem como quaisquer metas ou limites.

![A legenda do gráfico mostra valores e previsões concluídos e em andamento](/tableau/current/pt-br/online/pt-br/Img/pulse_legend.png)

#### Filtrar dados com funções de usuário em definições avançadas

Ao criar uma definição de métrica usando o editor avançado, agora você pode adicionar funções de usuário que filtram os dados para usuários ou grupos específicos.Essas funções serão uma alternativa útil se você não tiver segurança em nível de linha na fonte de dados à qual a definição de métrica está conectada.Para obter mais informações sobre como escrever funções de usuário, consulte [Funções de usuário](https://help.tableau.com/current/pro/desktop/pt-br/functions_functions_user.htm).

### Adicionado em 23 de outubro de 2025

#### Controlar os canais onde os usuários podem receber resumos

Como administrador de Tableau Cloud, agora você pode desativar a capacidade dos usuários de receber resumos do Tableau Pulse e alertas por e-mail e Slack.Quando um canal é desativado, uma mensagem é exibida informando os usuários sobre isso em suas preferências do Tableau Pulse.Para obter mais informações, consulte [Configurar resumos](https://help.tableau.com/current/online/pt-br/pulse_set_up.htm#digest-time).

![Configuração do site para canais de resumo](/tableau/current/pt-br/online/pt-br/Img/pulse_channel_setting.png)

#### Definir o dia em que os resumos são gerados

Como administrador do Tableau Cloud, agora você pode definir o dia da semana e o dia do mês em que os resumos semanais e mensais são gerados.O Tableau Pulse começa a gerar resumos no horário de início designado nesses dias.Para obter mais informações, consulte [Configurar resumos](https://help.tableau.com/current/online/pt-br/pulse_set_up.htm#digest-time).

![Configuração do site para agenda de resumo](/tableau/current/pt-br/online/pt-br/Img/pulse_schedule_setting.png)

### Adicionado em 3 de outubro de 2025

#### Verificar a previsão para uma métrica

O gráfico de visão geral de uma métrica agora mostra uma previsão de como deve ser o desempenho da métrica no restante do período.As previsões estão disponíveis para sites com uma edição de licença Tableau+ e aparecem apenas em métricas com intervalos de tempo até a data.Se o Tableau Pulse não for confiável em uma previsão, ela não aparecerá no gráfico de visão geral, mas você ainda poderá usar o botão Perguntar para ver a previsão.Se você não quiser que uma métrica mostre uma previsão, desative o tipo de informação de previsão na definição de métrica.Para obter mais informações sobre o tipo de insight de previsão, consulte [Tipos de informações no Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_insights_platform_insight_types.htm#InsightTypesList).

![Previsão de métrica para o final do mês](/tableau/current/pt-br/online/pt-br/Img/pulse_forecast.png)

#### Clonar uma definição de métrica existente

Obtenha vantagem na criação de uma definição de métrica clonando uma definição existente.Quando você clona uma definição, toda a configuração da definição original é transferida, exceto a etapa de governança.A clonagem será particularmente útil se você precisar configurar definições para diferentes medidas da mesma fonte de dados.Para salvar uma definição clonada, você deve alterar um ou mais filtros de medida, agregação, dimensão de tempo ou métrica ajustável para que a definição clonada não seja idêntica à definição original.Para obter mais informações, consulte [Clonar uma definição de métrica](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#clone).

![Botão Clonar definição](/tableau/current/pt-br/online/pt-br/Img/pulse_clone_definition.png)

#### Faça perguntas sobre períodos de tempo contínuo com Enhanced Q&A

Agora, você pode fazer perguntas sobre o que aconteceu com seus dados nos últimos 7, 14, 30, 60 ou 90 dias.Enhanced Q&A vai fornecer uma resposta que analisa esse período preciso, usando o mesmo filtro de janela de data contínua que você pode aplicar às métricas.Para acessar Enhanced Q&A, selecione o botão Perguntar em uma métrica e selecione uma pergunta de Enhanced Q&A.Ou, na página inicial do Pulse, selecione uma das perguntas de Enhanced Q&A para um grupo de métricas.Enhanced Q&A exige uma edição de licença Tableau+.

![Resultados de Enhanced Q&A nos últimos 14 dias](/tableau/current/pt-br/online/pt-br/Img/pulse_discover_last_14_days.png)

### Adicionado em 11 de setembro de 2025

#### Definir um deslocamento de data que se ajuste dinamicamente aos seus dados

Para métricas que abrangem um intervalo de tempo até a data, o valor mostrado para uma métrica é para a data de hoje.Se a fonte de dados da métrica não tiver dados para hoje, o valor da métrica será nulo.Defina um deslocamento de data dinâmico na definição de métrica para que a métrica mostre o valor de uma data no passado, em vez de nulo.Com um deslocamento dinâmico, o Tableau Pulse ajusta a série temporal de uma métrica para terminar com a data mais recente que tem dados.Para obter mais informações, consulte [Definir um deslocamento de data](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#date-offset).

![Configuração de tempo de deslocamento dinâmico](/tableau/current/pt-br/online/pt-br/Img/pulse_dynamic_offset.png)

#### Mais fácil de ler resumos do Discover

O Enhanced Q&A (Discover) usa formatação de marcação inteligente para gerar resumos de informações fáceis de ler.Os resumos de informações gerados por IA são estruturados automaticamente com cabeçalhos, marcadores e resumos, facilitando a digitalização e a compreensão rápida de suas informações.

**Observação:** no momento, os controles de formatação personalizados não são compatíveis com resumos de informações no Discover.

![Resumo de informações do Discover](/tableau/current/pt-br/online/pt-br/Img/pulse_discover_formatted_briefs.png)

### Adicionado em 28 de agosto de 2025

#### Mostrar mais colaboradores no gráfico de detalhamento

Curioso sobre como diferentes membros da dimensão estão contribuindo para uma métrica?Selecione Mostrar mais para listar mais colaboradores no gráfico de detalhamento.O gráfico de detalhamento mostra 7 colaboradores para começar, e mais 7 são mostrados cada vez que você seleciona Mostrar mais, até 50 colaboradores no total.

![Botão Mostrar mais colaboradores](/tableau/current/pt-br/online/pt-br/Img/pulse_show_more.png)

#### Definir o intervalo de tempo de uma métrica para uma janela de tempo contínua

Uma janela contínua mostra os dados mais recentes de 7, 14, 30, 60 ou 90 dias.Você também pode selecionar uma janela que mostra os dados de 1 ano em meses, e essa janela termina com o mês completo mais recente.O período de comparação para essas métricas segue a mesma janela contínua.

Para ajustar o intervalo de tempo, selecione a opção Filtro em uma métrica.Ao definir esse filtro, você cria uma nova métrica caso ainda não exista uma com esses filtros.Certifique-se de seguir a métrica filtrada para acompanhá-la.Os seguidores não são transferidos da métrica anterior.

![Opções de janela de tempo contínuo](/tableau/current/pt-br/online/pt-br/Img/pulse_rolling_window.gif)

#### Use a IA generativa para fazer perguntas ao explorar uma métrica (Tableau+)

Para qualquer métrica, você pode clicar em Perguntar para fazer perguntas usando a pesquisa semântica ou aprofundar-se com a IA generativa.Na mesma interface, use Ask Q&A para encontrar informações confiáveis rapidamente ou use Enhanced Q&A (Discover) para uma exploração mais conversacional e guiada por LLM no mesmo contexto.

![Perguntas da IA generativa sobre uma métrica](/tableau/current/pt-br/online/pt-br/Img/pulse_insight_ask_discover.png)

Em qualquer página de detalhes de métrica no Tableau Pulse, em Descobrir as principais informações, clique no botão Perguntar.Insira uma pergunta na primeira barra de pesquisa para executar a pesquisa semântica nas informações detectadas.Nos resultados da pesquisa, clique em uma pergunta com o ícone cintilante para usar Enhanced Q&A com exploração guiada por LLM.Na página Descubra mais que é aberta, faça perguntas de acompanhamento sobre a mesma métrica ou métricas relacionadas que você segue, tudo no mesmo fluxo de conversação.

Você pode fazer perguntas sobre métricas que compartilham a mesma fonte de dados.As respostas de LLM podem variar com base nos dados disponíveis e na cobertura de informações.Disponível apenas no Tableau+.

#### Roteamento de solicitação de LLM com reconhecimento geográfico compatível com a experiência Enhanced Q&A (Discover) e resumos de informações

O Enhanced Q&A (Discover) do Tableau Pulse oferece suporte ao roteamento de LLM com reconhecimento geográfico por meio do Einstein GPT Gateway usando Azure Open AI.(Tableau+ ou Einstein 1 é necessário.)Solicitações de LLM são roteadas para a região compatível mais próxima com base em sua organização do Salesforce, o que melhora a latência e oferece suporte aos requisitos de residência de dados.As solicitações do Discover são feitas usando o ID da organização do Salesforce, que permite controles de mascaramento e roteamento quando o direito necessário é usado.Os resumos de informações no Tableau Pulse, que usam IDs de organização gerenciadas pelo Tableau, também oferecem suporte a consultas de LLM com reconhecimento geográfico.

Nenhuma configuração manual ou seleção de região é necessária além dos direitos necessários.O mascaramento pode ser controlado quando vinculado a um direito pago.

Se a região mais próxima estiver indisponível ou sobrecarregada, o tráfego retornará automaticamente ao local do Azure OpenAI nos EUA.O fallback de qualquer região do Azure OpenAI sempre é roteado para a região do Azure OpenAI dos EUA, nunca para o OpenAI diretamente.Para obter mais informações, consulte [Roteamento de solicitação de LLM com reconhecimento geográfico na plataforma de IA generativa do Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm).

A configuração de fallback não pode ser desabilitada.Somente clientes Tableau+ têm acesso ao registro de auditoria para ver quando o fallback ocorre e podem obter os dados do evento de fallback dos registros de auditoria.

### Adicionado em 14 de agosto de 2025

#### Veja como as métricas relacionadas são semelhantes ou diferentes com as informações de Métrica correlacionada

Métricas correlacionadas são um novo tipo de informação que pode responder a perguntas como “Como a satisfação do cliente está relacionada ao tempo de espera?”O Tableau Pulse pode mostrar como uma métrica é semelhante ou diferente de outra métrica que foi sinalizada como candidata para consideração.

![Gráfico de métrica mostrando correlação](/tableau/current/pt-br/online/pt-br/Img/pulse_insight_correlated_metric.png)

Ao editar uma definição de métrica, você pode escolher até cinco candidatos para o Tableau Pulse a serem considerados para correlação com a métrica.Esses candidatos são definições de métricas que você considera relacionadas à métrica e que devem se mover de maneiras semelhantes ou fortemente diferentes.

![Opções para selecionar candidatos de correlação](/tableau/current/pt-br/online/pt-br/Img/pulse_insight_correlated_metric_candidates.png)

Para obter mais informações sobre como configurar métricas correlacionadas, consulte [Configurar informações](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#configure-insights).

#### Acompanhe as informações e os alertas do Tableau Pulse no aplicativo do Tableau para Microsoft Teams

Mais recursos do Tableau Pulse agora estão disponíveis no aplicativo do Tableau.

- Resumo de informações: verifique o resumo de informações na página inicial do Tableau Pulse para obter uma visão geral de alterações importantes em seus dados.
- Alertas: veja alertas para alterações desfavoráveis nas métricas que você segue.
- Informações de métricas no seu idioma preferido: as informações mostradas para métricas individuais refletem automaticamente o idioma definido para o Microsoft Teams.Observe que o resumo de informações usa o idioma definido para o aplicativo do Tableau, que é uma configuração separada da configuração de idioma do Microsoft Teams.

![Tableau Pulse no aplicativo Microsoft Teams](/tableau/current/pt-br/online/pt-br/Img/pulse_teams_app.png)

Para obter informações sobre o aplicativo do Tableau para Microsoft Teams, consulte [Guia de instalação: aplicativo do Tableau para Microsoft Teams](https://github.com/tableau/tableau-app-msft-teams).

### Adicionado em 7 de agosto de 2025

#### Mostrar metas ou limites no gráfico de detalhamento de métrica

Na guia Detalhamento de uma métrica, você pode alterar os detalhes do gráfico para mostrar os dados da meta ou do limite.Essa opção só vai aparecer se houver uma meta ou um limite de fonte de dados, estabelecido na definição de uma métrica.Para desativar essa opção, ajuste as informações de Detalhamento de meta e limite nas configurações de informações de uma definição de métrica.Para obter informações sobre como ajustar informações, consulte [Configurar informações](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#configure-insights).Para obter informações sobre detalhes de métricas, consulte [Explorar métricas detalhadamente, ajustar o intervalo de tempo ou aplicar filtros](https://help.tableau.com/current/online/pt-br/pulse_explore_metrics.htm#explore-detail).

![Opções de detalhes do gráfico](/tableau/current/pt-br/online/pt-br/Img/pulse_chart_detail.png)

#### Obter alertas do Slack fora do ciclo

Se você não estiver agendado para receber um resumo do Slack em um dia em que o Tableau Pulse identifica um alerta, você receberá uma mensagem do Slack com esse alerta.O Tableau Pulse verifica as métricas que você acompanha a cada 24 horas para ver se elas ultrapassaram um limite desfavorável ou se há uma nova tendência desfavorável para os dados.Nos dias em que você receber um resumo do Slack, o alerta aparecerá na parte superior do resumo, em vez de como uma mensagem separada.Para obter informações sobre alertas, consulte [Obter alertas do Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_alerts.htm).

![Alerta do Tableau Pulse no Slack](/tableau/current/pt-br/online/pt-br/Img/pulse_slack_alert.png)

### Adicionado em 24 de julho de 2025

#### Obter alertas de limite

Quando uma métrica que você está acompanhando ultrapassa um limite desfavorável, você é notificado por e-mail, Slack e Tableau Mobile, e um alerta é exibido no site do Tableau Pulse.Para obter mais informações, consulte [Obter alertas do Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_alerts.htm).

![Alerta de limite ultrapassado](/tableau/current/pt-br/online/pt-br/Img/pulse_threshold_crossed_alert.png)

#### Definir um intervalo de limite desfavorável

Defina se uma métrica deve permanecer acima ou abaixo de um limite.Você pode definir um intervalo desfavorável para limites de fonte de dados e limites manuais.Quando o valor agregado de uma métrica ultrapassa o intervalo desfavorável, o Tableau Pulse gera um alerta de limite.Para obter mais informações, consulte [Configurar limites e metas de fonte de dados](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#ds-goal) e [Criar um limite ou uma meta manual](https://help.tableau.com/current/online/pt-br/pulse_goals.htm#create-goal).

![Configuração do intervalo de limite desfavorável](/tableau/current/pt-br/online/pt-br/Img/pulse_threshold_unfavorable_range.png)

#### Procurar e classificar definições de métricas

Na guia Procurar métricas, selecione o ícone de pesquisa para pesquisar a lista de definições de métricas.Selecione os cabeçalhos de coluna Certificado, Definição de métrica ou Métricas para classificar por essas colunas.

![Pesquisar definições de métricas](/tableau/current/pt-br/online/pt-br/Img/pulse_search_definitions.png)

### Adicionado em 10 de julho de 2025

#### Descubra informações em várias métricas com análise de métricas cruzadas

Enhanced Q&A (Descoberta) agora oferece suporte à análise entre métricas, permitindo que você compare métricas lado a lado e apresente padrões significativos.Esse recurso pode destacar colaboradores compartilhados, detectar quando as tendências se movem juntas ou em direções opostas, sinalizar entidades que são exceções em várias métricas e identificar métricas que estão juntas acima ou abaixo dos intervalos esperados, tudo em uma única resposta em linguagem natural.Para mais informações, consulte [Faça perguntas e descubra informações no Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_ask_discover_qa.htm).

### Adicionado em 5 de junho de 2025

#### Mantenha-se informado com e-mails de alerta fora do ciclo

O Tableau Pulse enviará um e-mail se identificar alertas em um dia que você não está agendado para receber um resumo.Anteriormente, os alertas eram enviados apenas como parte de resumos.Se a frequência do resumo foi definida como semanal ou mensal, você não recebeu notificações por e-mail sobre alertas encontrados em dias sem um resumo.Para obter mais informações sobre alertas, consulte [Obter alertas do Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_alerts.htm).

![E-mail de alerta do Tableau Pulse](/tableau/current/pt-br/online/pt-br/Img/pulse_alert_email.png)

### Adicionado em 22 de maio de 2025

#### Definir limites para métricas

Meça o desempenho de uma métrica em relação a um valor de limite definindo um limite ou uma fonte de dados manual.Os limites de fonte de dados são valores dinâmicos que você determina em uma definição de métrica.Os limites manuais são um valor estático único que você define em uma métrica individual.Qualquer pessoa que visualize uma métrica vê o valor do limite.Para obter mais informações, consulte [Configurar limites e metas de fonte de dados](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#ds-goal) e [Definição de limites e metas manuais com o Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_goals.htm).

![Limite definido em uma métrica](/tableau/current/pt-br/online/pt-br/Img/pulse_threshold.png)

### Adicionado em 7 de maio de 2025

#### Definir um calendário personalizado

Se o calendário gregoriano padrão não couber nos dados da sua organização, defina um calendário personalizado.Agora você tem a flexibilidade de configurar calendários, como um calendário de varejo 4-5-4.O Tableau Pulse agrega dados de métrica para diferentes intervalos de tempo e períodos de comparação com base no calendário personalizado.Para obter mais informações, consulte [Definir um calendário personalizado](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#custom-calendar).

![Configurações de calendário personalizadas](/tableau/current/pt-br/online/pt-br/Img/pulse_custom_calendar.png)

#### Faça perguntas com base nos membros da dimensão em Perguntas e respostas avançadas (Descubra mais)

Permita que seus usuários sigam sua curiosidade livremente, explorando diferentes regiões, segmentos ou períodos, tudo por meio de linguagem natural em Perguntas e respostas avançadas (Descubra mais).Agora, Descubra mais pode lidar com perguntas que filtram métricas com base em valores de dimensão (região, produto, segmento) ou comparam membros de dimensão (Oeste versus Leste) para descobrir padrões significativos.

Por exemplo, você pode pedir "Mostrar vendas para Califórnia" ou "Comparar APAC e EMEA" para expandir automaticamente sua exploração para o conjunto completo de métricas compatíveis.Para mais informações, consulte [Faça perguntas e descubra informações no Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_ask_discover_qa.htm#top).

![A página Descubra mais com uma pergunta sobre os membros da dimensão para definir o escopo do contexto](/tableau/current/pt-br/online/pt-br/Img/pulse_discover_dimension_question.png)

#### Faça perguntas e obtenha respostas no seu idioma preferido com as Perguntas e respostas avançadas (Descubra mais)

As Perguntas e respostas avançadas (Descubra mais) agora oferecem suporte a perguntas e respostas multilíngues, alinhadas com idiomas compatíveis do Tableau Cloud.Perguntas sugeridas, perguntas de acompanhamento e resumos de informações se adaptam à configuração de idioma do site.Descubra mais detecta o idioma de entrada à medida que você faz perguntas e retorna respostas LLM nesse idioma, mesmo que seja diferente do idioma do site ou dos dados.Os nomes e filtros de métricas sempre permanecem em sua linguagem original de autoria para maior clareza e consistência.Para obter mais informações, consulte [Suporte multilíngue para perguntas e respostas no Tableau Agent no Pulse](https://help.tableau.com/current/online/pt-br/pulse_ask_discover_qa.htm#Multilin).

![Página Descubra mais de Perguntas e respostas avançadas com resumo de informações e perguntas em espanhol](/tableau/current/pt-br/online/pt-br/Img/pulse_discover_multilingual.png)

### Adicionado em 24 de abril de 2025

#### Certificar definições de métrica

Diga aos outros que uma definição de métrica é confiável e recomendada certificando-a.Um selo certificado aparece em métricas baseadas em definições certificadas.Esse selo ajuda os usuários a se sentirem confiantes, confiando nessas métricas para tomar decisões de negócios.

Você certifica uma definição de métrica na nova etapa de governança que faz parte da edição ou criação de definições.As configurações de permissão existentes para definições de métricas também foram movidas para a etapa de governança.Para obter mais informações, consulte [Configurar a governança](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#configure-governance).

![Alternância de definição certificada](/tableau/current/pt-br/online/pt-br/Img/pulse_certified_definition.png)

### Adicionado em 10 de abril de 2025

#### Personalizar as métricas no resumo de informações

Quando você segue uma métrica, alterações notáveis sobre essa métrica podem aparecer no resumo de informações na parte superior da página inicial do Tableau Pulse e nos resumos de Slack e e-mail.Agora você pode personalizar ainda mais esses resumos silenciando as métricas.Quando você silencia uma métrica, as informações sobre essa métrica específica são removidas do resumo sem deixar de seguir a métrica.Para obter mais informações, consulte [Personalizar sua página inicial e resumos](https://help.tableau.com/current/online/pt-br/pulse_explore_metrics.htm#Grouping).

### Adicionado em 27 de março de 2025

#### Definir uma data de comparação personalizada para métricas

Para métricas filtradas para Hoje ou Ontem, uma comparação personalizada substitui a comparação com o dia anterior ou o mesmo dia de um ano atrás.Essa opção de comparação permite comparar dados de eventos que não caem na mesma data a cada ano.Para obter mais informações, consulte [Definir uma comparação diária personalizada](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#custom-daily).

![Configurações personalizadas de comparação diária e de data de referência](/tableau/current/pt-br/online/pt-br/Img/pulse_custom_comparison.png)

#### Escolha o número de casas decimais para valores métricos

Se seus dados precisarem ser formatados com um número consistente de casas decimais, você poderá escolher o número exato, de 0 a 5.Por padrão, o Tableau Pulse determina automaticamente o número de casas decimais a serem mostradas, com valores maiores mostrando menos casas decimais.Para obter mais informações, consulte [Definir opções de métricas](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#options).

![Opções de casas decimais: 0 a 5](/tableau/current/pt-br/online/pt-br/Img/pulse_decimal_places.png)

Adicionado em 13 de março de 2025

#### Descubra mais informações com Perguntas e respostas avançadas (Tableau+)

O Enhanced Q&A (Discover) facilita a exploração de informações em grupos de métricas críticas para os negócios e, em seguida, aprofunda-se na página Descobrir.Quando as métricas no Tableau Pulse são agrupadas por fonte de dados, definição ou intervalo de tempo, o Discover usa algoritmos estatísticos para examinar métricas agrupadas e revelar informações que são relevantes, interessantes e que valem a pena investigar.

![A página Descover no Tableau Pulse com um resumo de informações, fontes de métricas e uma nova pergunta inserida por um usuário](/tableau/current/pt-br/online/pt-br/Img/pulse_discover_intro.png)

A experiência de Perguntas e respostas avançadas fornece informações essenciais intuitivas, visualizações relevantes, referências de fontes e perguntas de acompanhamento sugeridas para ajudar você a se aprofundar mais.Como ele é alimentado pela IA do Tableau, você pode fazer perguntas com suas próprias palavras para obter respostas relevantes e em linguagem natural sobre seus dados.

As Perguntas e respostas avançadas (Descubra mais) estão disponíveis como um recurso premium do Tableau+ no Tableau Pulse, tanto na Web quanto em dispositivos móveis.O Enhanced Q&A (Discover) deve ser ativado nas configurações Tableau Cloud site e requer uma conexão com uma organização do Salesforce que tenha Einstein IA generativa configurada para a organização do Salesforce selecionada.Para obter mais informações, consulte [Faça perguntas e descubra informações no Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_ask_discover_qa.htm) e [Ativar o Tableau Agent no Pulse](https://help.tableau.com/current/online/pt-br/pulse_set_up.htm#tableau-enhancedQA-discover).

#### Melhores correspondências semânticas em qualquer idioma para Ask Q&A

Ativar essa configuração melhora a correspondência semântica para qualquer idioma quando você usa o Ask Q&A.Quando essa configuração está ativada, perguntas e textos de informações são enviados ao OpenAI como parte da correspondência semântica.Todas as chamadas para o OpenAI passam pelo [Camada de Confiança do Einstein](https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_layer.htm&type=5).Para obter mais informações, consulte [Ative melhores correspondências semânticas para Ask Q&A no Tableau](https://help.tableau.com/current/online/pt-br/pulse_set_up.htm#tableau-better-semantic-match-ask)

#### Receba alertas sobre novas tendências desfavoráveis

Se o Tableau Pulse detectar uma nova tendência desfavorável nos dados de uma métrica que você segue, você receberá um alerta sobre essa tendência em seu e-mail e nos resumos do Slack.Se você usar o Tableau Mobile, também receberá uma notificação no seu dispositivo móvel.Para obter mais informações, consulte [Obter alertas do Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_alerts.htm).

![Alerta do Tableau Mobile Pulse para nova tendência desfavorável](/tableau/current/pt-br/online/pt-br/Img/pulse_mobile_alert.png)

#### Controle quem pode criar definições de métricas com base em uma fonte de dados

As fontes de dados têm um novo recurso de permissão Criar definições de métricas.Com esse recurso, agora você pode controlar separadamente quem pode criar definições de métricas com base em uma fonte de dados e quem pode visualizar métricas que usam essa fonte de dados.Para obter mais informações, consulte [Permissões para criar definições de métricas](https://help.tableau.com/current/online/pt-br/pulse_set_up.htm#permissions-create-definition).

![Permissão de fonte de dados para Criar definições de métricas](/tableau/current/pt-br/online/pt-br/Img/pulse_data_source_permission.png)

#### Ajustar quando o Tableau Pulse começa a gerar resumos

Os administradores do site do Tableau podem definir o horário em que o Tableau Pulse começa a gerar e-mails e resumos do Slack.Dessa forma, se seus dados forem atualizados em um horário específico, os resumos refletirão os dados mais recentes.Para obter mais informações, consulte [Configurar resumos](https://help.tableau.com/current/online/pt-br/pulse_set_up.htm#digest-time).

![Configuração do site para hora de início do resumo](/tableau/current/pt-br/online/pt-br/Img/pulse_digest_site_setting.png)

#### Defina o tipo de agregação para metas de fonte de dados

Agora você pode escolher como o Tableau Pulse agrega os dados para uma meta de fonte de dados.As medidas podem ser agregadas como uma soma, média, mediana, máximo ou mínimo, e as dimensões podem ser agregadas como uma contagem ou contagem distinta para produzir uma medida.Anteriormente, todas as metas da fonte de dados eram agregadas como uma soma.Além disso, agora você pode definir metas de fonte de dados para definições de métricas que usam qualquer agregação.Anteriormente, você podia criar metas de fonte de dados apenas para definições de métricas em que a medida era agregada como uma soma ou contagem.Para obter mais informações, consulte [Configurar limites e metas de fonte de dados](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#ds-goal).

![Seletor de agregação de metas de fonte de dados](/tableau/current/pt-br/online/pt-br/Img/pulse_ds_goal_aggregation.png)

#### Criar uma meta de fonte de dados avançada

O editor avançado permite que você crie metas de fonte de dados usando o conhecido ambiente de criação de visualizações do Tableau.Você pode usar o editor avançado para criar metas com base em campos calculados.Para obter mais informações, consulte [Configurar limites e metas de fonte de dados](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#ds-goal).

![Opção de meta avançada de fonte de dados](/tableau/current/pt-br/online/pt-br/Img/pulse_ds_goal_advanced.png)

Adicionado em janeiro de 2025

#### Metas de fonte de dados do Tableau Pulse

Ao criar ou editar uma definição de métrica, você pode definir uma meta que use um campo da sua fonte de dados para especificar os valores da meta.Essa meta aparece nas métricas com base na definição e é somada com base no intervalo de tempo de uma métrica.Para obter mais informações, consulte [Configurar limites e metas de fonte de dados](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#ds-goal) e [Requisitos de fonte de dados para definições de métricas](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#ds-requirement-goals).

#### Tableau Pulse disponível em 14 idiomas

O Tableau Pulse agora reflete o idioma e a localidade definidos pelo usuário no Tableau Cloud e o idioma definido para o dispositivo no Tableau Mobile.O Tableau é compatível com os idiomas inglês (EUA), inglês (Reino Unido), holandês, francês (França), francês (Canadá), alemão, italiano, espanhol, português do Brasil, sueco, japonês, coreano, chinês tradicional, chinês simplificado e tailandês.Para obter mais informações, consulte [Especificação técnica de site do Tableau Cloud](https://www.tableau.com/pt-br/products/techspecs).

#### Links do Tableau Pulse para conteúdo relacionado

Ao criar ou editar uma definição de métrica, você pode adicionar links para conteúdo relacionado.Esses links aparecem em cada página Exploração de informações de uma métrica.Considere incluir links para painéis relacionados, canais do Slack ou fluxos de trabalho para ajudar outras pessoas a acompanhar os dados.Para obter mais informações, consulte [Configurar a definição principal](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#create).

#### Novo estilo de borda do Tableau Pulse para objeto de painel

Ao incorporar uma métrica em um painel, você pode selecionar a opção de estilo do Tableau Pulse para que o objeto do painel se assemelhe aos cartões de métricas com cantos arredondados no Tableau Pulse.Sem essa opção de estilo, as métricas em um painel se assemelham a outros objetos de painel sem bordas.Para obter mais informações, consulte [Adicionar métricas a painéis e criar métricas a partir de painéis](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#dashboard-object).

Adicionado em dezembro de 2024

#### Desative as informações de valores inesperados no Tableau Pulse

Nas configurações de definição de métricas (guia Informações), você pode desativar as informações de Valores inesperados para ocultar a descrição do texto e o intervalo esperado (faixa sombreada em azul no gráfico).Para obter mais informações, consulte [Tipos de informações no Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_insights_platform_insight_types.htm#InsightTypesList).

Adicionado em novembro de 2024

#### Configuração de classificação de informações personalizadas do Tableau Pulse

Os administradores podem ativar ou desativar a classificação de informações personalizadas do Tableau Pulse nas configurações do site, independentemente da configuração para implantar o Tableau Pulse.Para obter mais informações, consulte [Desativar a classificação de informações personalizadas](https://help.tableau.com/current/online/pt-br/pulse_set_up.htm#PersonalizedInsightRankingSet).

Adicionado em setembro de 2024

#### Configuração de moeda do Tableau Pulse

Ao configurar sua definição para usar o formato de número de moeda, agora você pode definir qual moeda do país usar, e o Tableau Pulse exibirá esse símbolo de moeda e formato de número.

### Adicionado em agosto de 2024

#### Objeto do painel do Tableau Pulse

Agora você pode adicionar um objeto Pulse Metric aos seus painéis.Ao adicionar esse objeto, você pode escolher entre métricas que se conectam às mesmas fontes de dados publicadas que são usadas pela pasta de trabalho.Para obter mais informações, consulte [Adicionar métricas a painéis e criar métricas a partir de painéis](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#dashboard-object).

#### Agrupamento e classificação do Tableau Pulse

Personalize sua página inicial e os resumos do Tableau Pulse agrupando e classificando métricas.Agora, você pode classificar as métricas com base em quão recentemente você as seguiu ou agrupe métricas que compartilham uma definição de métrica ou uma fonte de dados.Para obter mais informações, consulte [Personalizar sua página inicial e resumos](https://help.tableau.com/current/online/pt-br/pulse_explore_metrics.htm#Grouping).

#### Metas do Tableau Pulse

Criar uma meta no Tableau Pulse para monitorar o progresso de uma métrica em direção a essa meta.Depois que uma meta for criada, você verá seu progresso em direção a ela nos seus resumos do Tableau Pulse e na sua página inicial do Tableau Pulse.Para obter mais informações, consulte [Definição de limites e metas manuais com o Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_goals.htm).

#### O Tableau Pulse melhorou a experiência de perguntas para explorar informações

Faça mais perguntas sobre uma métrica para obter sugestões de informações com base na mesma definição de métrica.Agora você pode inserir perguntas que ajustam a granularidade do tempo e aplicam filtros dimensionais para a exibição de métrica atual.Por exemplo, “Vendas na Califórnia na semana passada”, “Ampliar a tecnologia” ou “E ontem?”Para obter mais informações, consulte [Como o Tableau Pulse aborda a PNL com perguntas e respostas para capacitar todos](https://www.tableau.com/pt-br/blog/how-tableau-pulse-approaches-nlp-with-qa).

#### Aplicativo Tableau Pulse para Salesforce

O aplicativo Pulse para Salesforce conecta sua organização Salesforce ao Tableau, cria métricas com base nos seus dados do Salesforce e exibe essas métricas no Salesforce.Para obter mais informações, consulte [Configurar o aplicativo Pulse para Salesforce](https://help.tableau.com/current/online/pt-br/pulse_salesforce.htm).

Adicionado em julho de 2024

#### Granularidade de tempo mínimo do Tableau Pulse

Agora você pode definir uma granularidade de tempo mínima para uma definição de métrica, o que limita os intervalos de tempo que os usuários podem selecionar ao filtrar para criar métricas.Isso evita que os usuários selecionem intervalos de tempo que resultariam em um gráfico vazio porque não existem dados para essa granularidade.Para obter mais informações, consulte [Definir o valor da métrica](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#Define).

#### Início da semana do Tableau Pulse com base na fonte de dados

Se a fonte de dados à qual uma métrica se conecta tiver um início de semana diferente do padrão (domingo), a métrica refletirá esse dia de início.Esse dia aparece como o primeiro dia da semana para gráficos de métricas e informações que lidam com valores semanais.

#### Edição de definição de métrica restrita do Tableau Pulse

Você pode restringir quem pode editar ou excluir uma definição de métrica para que apenas usuários e grupos específicos tenham acesso.Para obter mais informações, consulte [Restringir a edição para definições e limites e metas manuais](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#edit-permissions).

#### Tipo de informação sobre valores discrepantes em nível de registro do Tableau Pulse

Um novo tipo de informação, valores discrepantes em nível de registro, agora está disponível para ajudar você a identificar facilmente valores discrepantes em seus dados que estão afetando os valores das métricas.Esse tipo de informação mostra valores extremamente altos ou baixos para uma métrica, no contexto dos valores de nível de linha da métrica durante um período.Para obter mais informações, consulte [Tipos de informações no Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_insights_platform_insight_types.htm#InsightTypesList).

#### Configuração de informações de valores discrepantes do Tableau Pulse

Ative ou desative o tipo de informação de valores discrepantes em nível de registro para controlar se o Tableau Pulse procura valores extremamente altos ou baixos em seus dados.Para obter mais informações, consulte [Configurar informações](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#configure-insights).

Adicionado em junho de 2024

#### Deslocamentos de data do Tableau Pulse

Agora você pode adicionar um deslocamento de data à sua definição de métrica para alterar o ponto final na série temporal de “Hoje” para um determinado número de dias no passado.Para obter mais informações, consulte [Definir o valor da métrica](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#Define).

#### Melhorias no filtro de métrica ajustável do Tableau Pulse

As opções de filtro de métrica que você pode selecionar agora mostram apenas valores relevantes quando os filtros de definição são aplicados a uma definição de métrica.Isso significa que se uma definição de métrica tiver um filtro de definição para limitar os dados a uma determinada região, por exemplo, apenas as cidades dessa região aparecerão como opções para filtros de métrica ajustáveis.

#### Classificação de informações personalizadas do Tableau Pulse

Aprimore sua experiência de informações indicando ao Tableau Pulse quais informações você considera mais valiosas.Seus comentários positivos e negativos sobre as informações influenciam quais informações você vê primeiro.

#### Gráficos do Tableau Pulse no Slack

Ao verificar o resumo do Tableau Pulse no Slack, você verá um gráfico minigráfico que mostra os dados desse período.

Adicionado em março de 2024

#### O Tableau Pulse melhorou as recomendações de métricas para painéis

Ao explorar métricas recomendadas para painéis, o Tableau agora mostra recomendações mais relevantes e informativas.Além disso, os campos calculados da fonte de dados agora aparecem nas recomendações.

#### Campos pré-agregados do Tableau Pulse em definições de métricas

Ao criar uma definição, agora você pode selecionar um campo pré-agregado na fonte de dados e usá-lo como medida.

#### Filtros aplicados do Tableau Pulse mostrados para métricas

Ao visitar a página Exploração de informações de uma métrica, os filtros específicos aplicados a essa métrica agora são listados acima do gráfico.

#### O Tableau Pulse melhorou as opções de navegação

O ícone cintilante do Tableau Pulse (canto superior esquerdo da página Exploração de Informações) agora inclui opções suspensas para navegar até a página inicial do Tableau Cloud e métricas seguidas.

#### Perguntas ad hoc do Tableau Pulse para obter informações

Na experiência de informações guiadas, clique no botão Perguntar e insira suas próprias perguntas relacionadas às informações apresentadas para uma métrica.Receba sugestões semanticamente correspondentes para obter mais informações.Para obter mais informações, consulte [Como o Tableau Pulse aborda a PNL com perguntas e respostas para capacitar todos](https://www.tableau.com/pt-br/blog/how-tableau-pulse-approaches-nlp-with-qa).

Adicionado em fevereiro de 2024

#### Métricas de acompanhamento do Tableau Pulse

Ajuste os valores do filtro e seguir diferentes métricas com base na mesma definição.Quando você segue uma métrica, o período e as seleções de filtro são preservados em sua página inicial e nos resumos do Tableau Pulse.Para obter mais informações, consulte [Siga as métricas](https://help.tableau.com/current/online/pt-br/pulse_explore_metrics.htm#follow).

#### Informações guiadas do Tableau Pulse

O Tableau Pulse fornece um caminho para explorar seus dados, trazendo à tona perguntas para cada informação detectada para uma métrica.À medida que você clica nas perguntas sugeridas sobre seus dados, as respostas são reveladas em gráficos fáceis de ler com informações sobre os dados subjacentes.[Explorar métricas detalhadamente, ajustar o intervalo de tempo ou aplicar filtros](https://help.tableau.com/current/online/pt-br/pulse_explore_metrics.htm#explore-detail).

#### Plataforma de informações do Tableau Pulse

A plataforma de informações detecta automaticamente os motivadores, as tendências, os contribuidores e os valores discrepantes para métricas.Ela sinaliza e descreve de forma proativa informações importantes usando linguagem natural e explicações visuais.Para obter mais detalhes, consulte [A plataforma de informações e os tipos de informações no Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_insights_platform_insight_types.htm).

#### Resumos de informações do Tableau Pulse

O Tableau Pulse analisa as métricas que você segue e utiliza a IA no Tableau para resumir as informações mais significativas.Os resumos de informações usam um modelo de linguagem grande (LLM) para fornecer uma visão geral personalizada em linguagem simples.A IA no Tableau é baseada na Camada de confiança do Einstein, o que significa que ela permite experiências confiáveis, éticas e abertas baseadas em IA sem comprometer a privacidade e a segurança de dados.Para obter mais informações, consulte [Resumos de informações destacam métricas de interesse](https://help.tableau.com/current/online/pt-br/pulse_insights_platform_insight_types.htm#insight-summaries).

#### Camada de métricas do Tableau Pulse

A camada de métricas fornece uma única fonte de verdade para seus dados.Crie definições de métricas para especificar os metadados principais nos quais as métricas se baseiam e, em seguida, ajuste filtros e opções de tempo para criar métricas para diferentes grupos de seguidores.Para obter mais informações, consulte [Criar métricas com o Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm).

#### Métricas recomendadas do Tableau Pulse para painéis

Comece na criação de métricas selecionando as métricas recomendadas exibidas para os painéis do Tableau.Para obter mais informações, consulte [Adicionar métricas a painéis e criar métricas a partir de painéis](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#recommended-metrics).

#### Configuração de implantação do Tableau Pulse

Escolha implantar o Tableau Pulse para um único grupo de usuários ou para todos os usuários no seu site do Tableau.Para obter mais informações, consulte [Implantar o Tableau Pulse em seu site](https://help.tableau.com/current/online/pt-br/pulse_set_up.htm#site-setting).

#### Configuração de resumos de informações do Tableau Pulse

Os resumos de informações podem ser ativados ou desativados independentemente da configuração do site usada para implantar o Tableau Pulse.Para obter mais informações, consulte [IA no Tableau para Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_set_up.htm#tableau-ai).

#### Suporte ao calendário fiscal do Tableau Pulse

O Tableau Pulse agora reflete calendários fiscais definidos em uma fonte de dados ou em campos específicos de uma fonte de dados.Para obter mais informações, consulte [Como os calendários fiscais funcionam com métricas](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#fiscal).

#### Informações administrativas do Tableau Pulse

Os metadados do Tableau Puse foram adicionados às fontes de dados Conteúdo do site, Usuários e Assinaturas para Informações administrativas.Os administradores podem usar essas fontes de dados para aprender sobre as definições e métricas de um site.Para obter mais informações, consulte [Usar as Informações administrativas para criar Exibições personalizadas](https://help.tableau.com/current/online/pt-br/adminview_insights.htm).

#### Comparação de horário primário do Tableau Pulse

Agora você pode definir uma comparação de horário primário como parte de uma definição de métrica, e todas as métricas baseadas na definição usarão essa comparação em resumos e informações.Para obter mais informações, consulte [Definir o valor da métrica](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#Define).