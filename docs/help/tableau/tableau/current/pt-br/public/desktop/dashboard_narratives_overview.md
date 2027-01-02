---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a24c62fb033d6491fd38da639f3b1c2c6dc33054a6706cdc93e122e487084d0
title: Tableau Agent em painéis
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/dashboard_narratives_overview.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/dashboard_narratives_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 64e436c397950f1ca15b42b5810c5bfd1eb91a3a4c5e5a4d9eae6b1c3ba6b22a
description: Create AI-generated dashboard narratives and insights with Tableau Agent (beta).
products:
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Tableau Agent em painéis

**Observação**: o Tableau Agent em Painéis está disponível no Tableau Server versão 2026.3 e posterior.Se estiver se conectando ao seu provedor de LLM usando um gateway personalizado com autenticação OAuth, o Tableau Agent em Painéis não é compatível.Para usar o Tableau Agent em painéis com o Tableau Server, é necessário optar pela versão beta.Para obter mais informações, consulte [Ativar a IA no seu site do Tableau Server](https://help.tableau.com/current/server/pt-br/sites_gai_server.htm).

Como analista de dados, você se empenha em criar painéis para usuários corporativos, a fim de ajudá-los a identificar informações rapidamente e tomar medidas em relação ao que é mais importante.No entanto, esses consumidores podem levar algum tempo para encontrar as informações certas, examinar o painel para encontrar os dados certos nos quais se concentrar ou até mesmo saber se esse painel é adequado para eles.

Além disso, eles podem ter perguntas ou querer se aprofundar para entender determinados pontos de dados.Isso pode resultar em trabalho adicional para você, o autor.

Conheça o Tableau Agent em painéis, um assistente de IA para seus consumidores do painel.O Tableau Agent pode fornecer uma visão geral sobre os dados em um painel e obter informações relevantes rapidamente com o simples clique de um botão.Os usuários também podem fazer perguntas detalhadas sobre os dados subjacentes, simplesmente digitando sua pergunta em uma caixa de texto usando linguagem natural.

O Tableau Agent não pode ajudar você a criar um painel.Mas ele pode apresentar um breve resumo sobre o painel, informações por meio de gráficos e responder a perguntas com texto e tabelas.

![Painel do Tableau com o painel do Tableau Agent aberto e mostrando uma visão geral, informações e respostas para perguntas.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_dashboard_all_264.1.png)

## O que está incluído

O Tableau Agent em painéis inclui 3 recursos:

- Visão geral do painel
- Dashboard Insights
- Perguntas e respostas sobre painéis

Todos esses recursos levam em consideração a sua segurança, respeitando rigorosamente todas as suas permissões existentes, os controles de acesso e a segurança em nível de linha do Tableau.Os usuários só poderão acessar os dados que você desejar que eles vejam.Para usar ao máximo todos esses recursos, os usuários devem receber as permissões Acesso à IA e Consultar dados completos.Para obter mais informações, consulte [Pré-requisitos](#Prerequisites).

### Visão geral do painel

_Compatível com Tableau Cloud (com Tableau Cloud+ ou Tableau+) e Tableau Server versão 2026.3 e posterior (com Tableau Server+)_

A Visão geral do painel digitaliza as visualizações em um painel e retorna um resumo para informar ao visualizador sobre o que o painel trata.Isso ajuda os usuários do painel a entender o contexto do painel, facilita sua integração rápida e permite que saibam que o painel foi feito para eles.

Como autor de painel, você pode ativar ou desativar esse recurso por painel.A opção de configurar os recursos do Tableau Agent em Painéis está disponível no Tableau Desktop e na web no Tableau Cloud e no Tableau Server.

![Painel do Tableau com o Tableau Agent aberto e mostrando um resumo do painel.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_dashboard_overview_264.1.png)

### Dashboard Insights

_Compatível com Tableau Cloud (com Tableau Cloud+ ou Tableau+) e Tableau Server versão 2026.3 e posterior (com Tableau Server+)_

O Dashboard Insights cria um conjunto de informações de resumo com base nas visualizações do painel.Ele não acessa nem inclui campos não utilizados em sua fonte de dados nas informações que cria.Com o Dashboard Insights, os consumidores de painel podem se concentrar rapidamente nas informações mais importantes, visualização por visualização.

Como autor, você pode ativar ou desativar as narrativas do painel para os consumidores em cada painel individualmente.Você também pode configurar a narrativa do painel para incluir ou excluir determinadas planilhas ou se concentrar apenas em alguns tipos de informações.

A opção de configurar os recursos do Tableau Agent em Painéis está disponível no Tableau Desktop e na web no Tableau Cloud e no Tableau Server.

![Painel do Tableau com o Tableau Agent aberto e mostrando informações por visualização.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_dashboard_insights_264.1.png)

O Tableau Agent pode criar os seguintes tipos de informações:

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td><b>Tipo de informação</b></td><td><b>Definição</b></td></tr><tr><td>Contribuição concentrada</td><td>Mostra quando um pequeno número de membros da dimensão constitui a maioria (50% ou mais) da contribuição para uma métrica.</td></tr><tr><td>Principais motivadores</td><td>Mostra os valores dos membros da dimensão que mais mudaram na mesma direção que a mudança observada na métrica.</td></tr><tr><td>Tendência atual</td><td>Mostra tendências atuais para comunicar a taxa de mudança, direção e flutuações do valor da métrica.</td></tr><tr><td>Mudança de tendência</td><td>Mostra novas tendências que variam significativamente da tendência atual.Essas informações comunicam a taxa de mudança, direção e flutuações do valor da métrica.</td></tr><tr><td>Colaboradores secundários</td><td>Mostra os valores mais baixos em uma dimensão para uma métrica dentro de um determinado intervalo de tempo.</td></tr><tr><td>Principais detratores</td><td>Mostra valores para membros de dimensão que mudaram mais na direção oposta à mudança observada na métrica.</td></tr><tr><td>Valores inesperados (valores discrepantes)</td><td>Mostra quando o valor de uma métrica para um determinado intervalo de tempo é maior ou menor que o intervalo esperado com base nas observações históricas da métrica.</td></tr></tbody></table>

### Perguntas e respostas sobre painéis

Compatível com Tableau Cloud (com Tableau Cloud+ ou Tableau+) e Tableau Server versão 2026.3 e posterior (com Tableau Server+)

Quando você tem uma pergunta sobre seu painel ou apenas deseja se aprofundar nos dados, as Perguntas e respostas sobre painéis são a solução.Com as permissões apropriadas, até os Viewers podem digitar uma pergunta sobre seus dados, e o Tableau Agent consultará a fonte de dados subjacente.

Com as Perguntas e respostas sobre painéis, você pode fazer perguntas do tipo “O quê” e “Por quê” usando linguagem natural.Por exemplo, “Quais unidades da Califórnia classificadas como atendimento de urgência apresentam um tempo médio de > 90 minutos?”.“Por que o “Cliente A” tem um lucro negativo grande?”.

O Tableau Agent pode responder a essas perguntas usando a fonte de dados da pasta de trabalho, publicada ou incorporada.

O Tableau Agent pode responder com texto e tabelas, ou até mesmo uma viz, e você pode se aprofundar na resposta para ver como ela ocorreu.As Perguntas e respostas sobre painéis mostram todas as etapas de entendimento que o Tableau Agent seguiu para encontrar sua resposta, bem como um resumo dos dados que ele usou, para que você possa ter certeza de que a resposta é precisa.

Como autor de painel, você pode ativar ou desativar esse recurso por painel.A opção de configurar os recursos do Tableau Agent em Painéis está disponível no Tableau Desktop e na web no Tableau Cloud e no Tableau Server.

Você também pode melhorar a qualidade da resposta do Tableau Agent ao carregar as preferências da empresa para sua organização, como a forma como sua empresa usa dados específicos ou uma terminologia distinta para o seu negócio.No momento, o upload de preferências da empresa é compatível apenas com o Tableau Cloud.

Além disso, se sua organização usa o Tableau Knowledge, o Tableau Agent do Perguntas e respostas sobre painéis se conecta diretamente ao seu gráfico de conhecimento.Ele avalia as preferências globais da empresa definidas em todo o grafo para orientar suas respostas, enquanto ingere automaticamente quaisquer preferências da empresa no nível da pasta de trabalho que você carregar.Para obter mais informações, consulte [Melhorar a qualidade da resposta para Perguntas e respostas sobre painéis](https://help.tableau.com/current/pro/desktop/pt-br/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A) e [Sobre o Tableau Knowledge](https://help.tableau.com/current/online/pt-br/tableau_knowledge_about.htm).

**Observação**: o Tableau Knowledge tem suporte atualmente no Tableau Cloud e não está disponível ao se conectar ao Tableau Server.

![Painel do Tableau mostrando uma resposta do Tableau Agent.](/tableau/current/pt-br/public/desktop/pt-br/Img/tab_gai_dashboard_Q_A_264.1.png)

## Tableau Agent e Confiança

_Aplica-se somente ao Tableau Cloud_

O Tableau Agent foi desenvolvido com base na [Camada de confiança do Einstein](https://help.tableau.com/current/tableau/pt-br/tableau_gai_einstein_trust_layer.htm) e herda todos os seus recursos de segurança, governança e confiança.À medida que você interage com o Tableau Agent, quaisquer dados enviados para o grande modelo de linguagem (LLM) não são salvos no LLM e nenhum dado do cliente é usado para treinar o modelo.

A Camada de confiança do Einstein pode ser usada para mascarar Informações de Identificação Pessoal (PII) antes que elas sejam enviadas ao LLM usando o mascaramento de dados baseado em padrões.Usando técnicas de aprendizado de máquina e correspondência de padrões, as PII em prompts são substituídas por tokens genéricos e então desmascaradas com valores originais na resposta.Para obter mais informações sobre como configurar o mascaramento de dados, consulte [Selecionar dados a serem mascarados](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5) na Ajuda do Salesforce.Para obter uma camada adicional de proteção, a Einstein Trust Layer garante que, depois que o prompt e a resposta forem processados pelo LLM, o LLM esqueça tanto o prompt quanto a resposta.

### Tableau Server (versão 2026.3 ou posteriores)

Os recursos de IA no Tableau, quando conectados ao Tableau Server, não passam pela camada de confiança do Einstein.Em vez disso, suas solicitações são enviadas diretamente para o seu provedor de LLM, seja diretamente ou por meio de um gateway personalizado.Isso inclui o mascaramento de PII para diferentes idiomas.Você é responsável por garantir que o serviço e o contrato possam detectar e proteger o PII de forma eficaz nos idiomas que o Tableau Agent aceita.

## Considerações sobre cobrança do Tableau Agent

**Observação**: a partir de outubro de 2025, a IA no Tableau não consome mais créditos de solicitação do Einstein para uso de IA.Outros serviços, como Data 360, ainda podem consumir outros tipos de créditos.Os créditos do Data 360 incluem créditos de serviço de dados e Flex.O tipo e o número de créditos consumidos variam de acordo com o modelo de crédito escolhido para sua organização do Salesforce.Para obter mais informações, consulte [Perguntas frequentes sobre solicitação do Einstein e atualizações de cartões de taxa de crédito Flex](https://help.salesforce.com/s/articleView?id=005197697&type=1) e [Considerações de cobrança para auditoria e feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) na Central de Ajuda do Salesforce.

Quando você usar recursos de IA generativa quando conectado ao Tableau Cloud, ele poderá consumir créditos de Data 360 se você estiver usando o recurso de coleta e armazenamento de dados do Einstein (também conhecido como trilha de auditoria) como parte de sua configuração de IA no Tableau.Para obter mais informações, consulte [Uso da IA no Tableau](https://help.tableau.com/current/tableau/pt-br/tableau_gai_usage.htm).

Você pode visualizar o consumo de crédito na sua organização do Salesforce usando painéis pré-criados e a Carteira Digital, ou conectar-se aos dados do Data 360 do Tableau e criar visualizações usando os dados das tabelas da Carteira Digital. Para obter mais informações, consulte [Exibir consumo de crédito](https://help.tableau.com/current/tableau/pt-br/tableau_gai_usage_view.htm).

Ao se conectar ao Tableau Agent no Tableau Server, você usará sua própria instância do provedor de LLM.Como seus dados estão fluindo por essa conexão dedicada, suas solicitações não passam pela camada de confiança do Einstein nem incorrem em qualquer cobrança associada.Seu uso será cobrado diretamente, de acordo com seu contrato de provedor de LLM específico.

## Pré-requisitos

Antes de usar o Tableau Agent no Tableau Dashboards, conclua os seguintes pré-requisitos:

- Conecte-se a um site do Tableau Cloud+, do Tableau+ Cloud, de avaliação do Tableau Cloud ou ao Tableau Server (versão 2026.3 e posterior) com Server+.
- (Administrador) Verifique se a configuração do site de IA no Tableau para o Tableau Agent em Painéis está ativada.Para obter mais informações, consulte [Ativar inteligência artificial no seu site do Tableau Cloud](https://help.tableau.com/current/online/pt-br/setup_tabAI_site_setting.htm)
- (Administrador, líder de projeto ou proprietário do conteúdo) Conceda as permissões da pasta de trabalho Acesso à IA e Consulta de dados completos para seus usuários do painel.Se habilitado, os usuários do Tableau Cloud também podem solicitar acesso diretamente do Tableau Agent na pasta de trabalho.Para obter mais informações, consulte [Configurar a IA no Tableau](https://help.tableau.com/current/online/pt-br/setup_tabAI_site_setting.htm#configure-ai-in-tableau) e [Permissões](https://help.tableau.com/current/online/pt-br/permissions.htm#DashboardAgent).
- (Criador) Use a [Lista de verificação de práticas recomendadas](https://help.tableau.com/current/online/pt-br/web_author_einstein_best_practice.htm) do Tableau Agent para garantir que sua fonte de dados, as pastas de trabalho e o painel sejam otimizados para o Tableau Agent.
- (Criador) Crie um arquivo .txt ou .md de preferências da empresa para ajudar o Tableau Agent a entender melhor seus dados empresariais, práticas e terminologia.Para obter mais informações, consulte [Melhorar a qualidade da resposta para Perguntas e respostas sobre painéis](https://help.tableau.com/current/pro/desktop/pt-br/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A).

## Quem pode fazer isso

Sua função no site afetará o que você pode fazer com o Tableau Agent em painéis.

- **Creator** e **Creator (Administrador de site)**: veja e use o Tableau Agent em painéis no modo de criação e visualização.Defina as configurações da no modo de criação.
- **Explorer (pode publicar**) e **Explorer (Administrador de site)**: veja e use o Tableau Agent em painéis no modo de criação e visualização.Defina as configurações da no modo de criação.
- **Explorer**: veja e use o Tableau Agent em painéis no modo de visualização.
- **Viewer**: veja e use o Tableau Agent em painéis no modo de visualização.É necessária a permissão de Acesso à IA e da pasta de trabalho Consulta de dados completos.

## Outros artigos nesta seção