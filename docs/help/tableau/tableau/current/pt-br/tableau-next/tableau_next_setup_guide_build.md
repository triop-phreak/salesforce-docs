---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a6cd7565ff0b51087608b9c21b9777d13989bc4d51b7ba4fe19dfe70a44d3117
title: "Etapa 7: criar Tableau Next"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/tableau-next/tableau_next_setup_guide_build.md
canonical_url: https://help.tableau.com/current/tableau-next/pt-br/tableau_next_setup_guide_build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 92206c9b158d52e74db03fcdf7ce91456e0563ed974193af60b5c56a664dfa5b
description: "Step 7 of Tableau Next setup: build workspaces, models, metrics, and dashboards."
products:
  - Tableau Next
---
[Pular para o conteúdo principal](#main-content)

# Etapa 7: criar Tableau Next

> [!WARNING]
> 
> A partir de 14 de outubro de 2025, o Data Cloud foi renomeado como Data 360. Durante essa transição, você pode ver referências a Data Cloud em nosso aplicativo e documentação. Embora o nome seja novo, a funcionalidade e o conteúdo permanecem inalterados.

**Quem faz essa etapa?** Qualquer usuário com conjunto de permissões de administrador do Tableau Next, analista de plataforma do Tableau Next ou analista de autoatendimento do Tableau Next.

**Sobre esta etapa:** com a configuração concluída e os recursos habilitados, você e sua equipe estão prontos para analisar e agir sobre seus dados no Tableau Next.

## Criar espaços de trabalho

**Por quê:** tudo no Tableau Next é criado dentro de um espaço de trabalho. Um espaço de trabalho é um local flexível para analistas criarem e reutilizarem ativos analíticos para responder a perguntas sobre seus dados.

Como fazer

1. Na página inicial do Tableau Next, clique em Novo espaço de trabalho.
2. Nomeie o espaço de trabalho.
3. Adicione uma descrição para o espaço de trabalho.

Saiba mais: [Analisar dados em espaços de trabalho do Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_about.htm)

## Conectar dados a espaços de trabalho

**Por quê:** o Tableau Next depende dos dados do Data Cloud. Isso pode ser feito acessando os ativos existentes no Data Cloud ou carregando dados (como um arquivo CSV ou do Excel) do Tableau Next para o Data Cloud.

Como fazer

1. Adicione um ativo de dados existente.
    
    1. Na guia do espaço de trabalho, clique em Adicionar e selecione Ativo existente.
    2. Na janela Selecionar um objeto para adicionar, selecione os ativos para carregar.
    3. Para restringir sua pesquisa, filtre os ativos por tipo ou insira um nome na caixa Pesquisar.
    4. Clique em Selecionar.
2. Carregue um arquivo.
    
    1. Em um novo espaço de trabalho: clique em Conectar a novos dados e, em seguida, clique em Fazer upload de arquivos.
    2. Em um espaço de trabalho existente: clique em Adicionar, selecione Novos dados e clique em Fazer upload de arquivos.

Saiba mais: [Adicionar dados a um espaço de trabalho do Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm)

## Criar modelos semânticos

**Por quê:** com os modelos semânticos, seus dados se tornam unificados em uma única fonte de verdade, acessível em todo o Salesforce. Os modelos semânticos fornecem uma maneira de seus dados serem interpretados de forma consistente em todo o Salesforce, mapeando-os para termos e lógica de negócios padronizados.

Como fazer

1. No espaço de trabalho, clique em Adicionar e selecione Novo modelo semântico.
2. Selecione o objeto de modelo de dados no qual você deseja criar relacionamentos e clique em Selecionar.
3. Para adicionar outro objeto de dados, em Objetos de dados, clique no ícone de adição.
4. Se você quiser conectar os objetos de dados com base em um campo comum, poderá criar um relacionamento. Você pode fazer isso manualmente ou deixar que o Einstein [sugira relacionamentos](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm) para você.
5. Clique em Mostrar sugestões, revise as sugestões e aplique-as se necessário. Você sempre pode ativar ou desativar as sugestões usando o botão Relacionamentos sugeridos.
6. Continue criando seu modelo adicionando mais objetos de dados, campos calculados, parâmetros e exibições lógicas. Para obter mais informações, consulte [Dados de estrutura dentro de um modelo semântico](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_model_builder.htm).

**Observação:** se você quiser usar o Concierge para explorar detalhes de métricas e painéis com linguagem natural, precisará habilitar a prontidão do agente de análise no modelo semântico do qual a métrica ou o painel é criado.

Saiba mais: [Sobre modelos semânticos](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_models.htm)

## Definir e adicionar métricas

**Por quê:** uma métrica é uma KPI de negócios que você pode acompanhar ao longo do tempo e usar para avaliar o desempenho ou os processos de negócios. Uma métrica é derivada de uma ou mais medidas. Você pode aplicar um sentimento a uma métrica (por exemplo, para cima é bom ou ruim), agregação (por exemplo, soma, não cumulativo, média, mínimo, máximo) e outros contextos de negócios.

Como fazer

1. No espaço de trabalho, abra o modelo que deseja usar para definir uma métrica.
2. Para criar uma nova métrica, na lista suspensa Novo, selecione Métricas.
3. Defina a métrica. Para obter mais informações, consulte [Criar uma métrica para um modelo semântico no Data 360](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm).

Saiba mais: [Sobre métricas](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)

## Criar visualizações e painéis

**Por quê:** o Tableau Next é uma plataforma para análise visual. Visualizações e painéis são essenciais para analisar dados no Tableau Next.

Como fazer

Criar visualizações e painéis é muito complexo para uma única seção passo a passo neste guia. Leia estes documentos de ajuda para compreender como criar visualizações e painéis ricos em recursos no Tableau Next.

- [Criar visualizações esclarecedoras no Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm)
    
    As visualizações são representações visuais de seus dados como uma tabela ou um gráfico. Uma visualização é uma maneira eficiente de explorar e analisar dados. No Tableau Next, você pode criar visualizações com recursos avançados, filtros, cálculos e ações.

- [Criar painéis eficientes com o Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm)
    
    O painel Tableau Einstein foi projetado para simplificar seu fluxo de trabalho, fornecendo uma visão geral clara e intuitiva de todas as informações críticas de que você precisa. Seja acompanhando métricas de desempenho, gerenciando tarefas ou monitorando dados importantes, os painéis reúnem tudo em um só lugar.

## Compartilhar e inserir ativos

**Por quê:** compartilhe seus espaços de trabalho e ativos com outros usuários. Insira métricas e painéis do Tableau Next em páginas do Lightning.

Como fazer

1. Compartilhar um ativo do Tableau Next com um usuário
    
    1. Em um espaço de trabalho, um painel, uma visualização ou um modelo semântico, clique em Compartilhar.
    2. Na guia Gerenciar acesso, insira o nome do usuário com o qual deseja compartilhar e selecione o usuário.
    3. Para espaços de trabalho, selecione a função Viewer ou Editor para o usuário. Apenas a função Viewer está disponível para outros tipos de ativos.
    4. Clique em Adicionar.
    5. Clique em Concluído para fechar as opções de compartilhamento.
2. Adicionar o painel do Tableau Next à página do Lightning
    
    1. Na página do Lightning na qual você deseja inserir um painel, clique no ícone Configurar e selecione Editar página.
    2. Na paleta de componentes do Criador de aplicativos do Lightning, selecione o Painel do Tableau Next e arraste o componente para a página.
    3. No painel de propriedades do componente, use a lista suspensa do painel para selecionar o painel a ser incorporado e configurar o restante das propriedades.
    4. Depois de inserir o componente, salve e ative a página do Lightning.
3. Adicionar o painel do Tableau Next à página do Lightning
    
    1. Na página do Lightning em que você deseja inserir uma métrica, clique no ícone Configurar e selecione Editar página.
    2. Na paleta de componentes do Criador de aplicativos do Lightning, selecione Métrica do Tableau Next e arraste o componente para a página.
    3. No painel de propriedades do componente, configure as propriedades.
    4. Depois de inserir o componente, salve e ative a página do Lightning.

Saiba mais: [Compartilhar e inserir](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_share.htm&type=5)

## Concluído!

Parabéns! Você criou o conteúdo analítico no Tableau Next.

## Recursos

- [Analisar dados nos espaços de trabalho do Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_about.htm&type=5)
- [Adicionar dados a um espaço de trabalho do Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm&type=5)
- [Criar um relacionamento com relacionamentos sugeridos](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm)
- [Habilitar a prontidão do agente de análise](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_agent_readiness_enable.htm)
- [Dados de estrutura dentro de um modelo semântico](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_model_builder.htm)
- [Sobre modelos semânticos](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_models.htm)
- [Criar uma métrica para um modelo semântico no Data 360](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm)
- [Sobre métricas](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)
- [Criar visualizações esclarecedoras no Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm)
- [Criar painéis eficientes com o Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm)
- [Compartilhar e inserir](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_share.htm&type=5)