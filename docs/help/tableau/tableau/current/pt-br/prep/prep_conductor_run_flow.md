---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 914bf1f94c481b54701a0ce75a5d52fab2bbbbb1b617a386e7aeb42669805e3d
title: Executar o fluxo
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/prep/prep_conductor_run_flow.md
canonical_url: https://help.tableau.com/current/prep/pt-br/prep_conductor_run_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d21bbeb4e9f48a8ffd7a29468c679ab8865f624731baed92c4492ce3e7df8870
description: Run a Tableau Prep flow manually to generate its output.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Pular para o conteúdo principal](#main-content)

# Executar o fluxo

> [!IMPORTANT]
> 
> **Importante**: a partir da versão 2020.4.1, Data Management não é mais necessário para executar fluxos manualmente na Web. Ele só será necessário (com o Tableau Prep Conductor habilitado) se você planejar a execução de fluxos de acordo com a agenda.

Para gerar sua saída de fluxo, você precisa executar seu fluxo. Ao executar o fluxo, todos os seus dados (não apenas a amostra de dados com a qual você pode estar trabalhando) são executados nas etapas do fluxo. Todas as suas operações de limpeza são aplicadas ao seu conjunto de dados completo, resultando em um conjunto de dados organizado e limpo que agora você pode usar para analisar seus dados.

**Observação** : a partir da versão 2021.4.1, ao executar fluxos que incluem parâmetros, você será solicitado a inserir valores de parâmetro. Você deve inserir os valores de parâmetro obrigatórios. Você também pode inserir qualquer valor de parâmetro opcional ou aceitar o valor atual (padrão) para o parâmetro. Para obter mais informações sobre como usar parâmetros em fluxos, consulte [Executar fluxos com parâmetros](https://help.tableau.com/current/prep/pt-br/prep_parameters.htm#run_flows).

## Opções de execução de fluxo

Execute seus fluxos manualmente, na linha de comando, usando métodos de fluxo da API REST do Tableau Server ou um agendamento.

- **Manual**: execute seus fluxos manualmente a qualquer momento no Tableau Prep Builder e na Web. O Data Management não é necessário. Os fluxos na Web devem ser publicados antes de serem executados. Para obter mais informações, consulte **Tableau Catalog**, na Ajuda do [Tableau Server](https://help.tableau.com/current/server/pt-br/prep_web_auth.htm#publishing-flows) ou do [Tableau Cloud](https://help.tableau.com/current/online/pt-br/prep_web_auth.htm#publishing-flows).
- **Interface de linha de comando**: se você não tiver o Data Management é possível executar fluxos um de cada vez usando a interface de linha de comando. Para obter mais informações, consulte [Atualizar arquivos de saída de fluxo a partir da linha de comando](https://help.tableau.com/current/prep/pt-br/prep_run_commandline.htm).
- **API REST**: use os métodos de API REST Fluxo e Tarefa de fluxo no Tableau Server para executar fluxos. O Data Management é necessário. Para obter mais informações, consulte [Métodos de fluxo](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_flow.htm) na Ajuda da API REST do Tableau Server.
- **Usando um agendamento**: no Tableau Server e no Tableau Cloud, você pode agendar fluxos únicos para executar ou executar vários fluxos um após o outro usando tarefas vinculadas. Seu servidor deve incluir o Data Management com o Tableau Prep Conductor habilitado.
    
    Para obter mais informações, consulte **Tableau Prep Conductor**, na Ajuda do [Tableau Server](https://help.tableau.com/current/server/pt-br/prep_publishserver_overview.htm) ou do [Tableau Cloud](https://help.tableau.com/current/online/pt-br/prep_conductor_online_intro.htm). Para obter informações sobre como agendar seu fluxo para execução automática, consulte [Agendar uma tarefa de fluxo](https://help.tableau.com/current/server/pt-br/prep_conductor_online_schedule_flow_task.htm) na ajuda do Tableau Server.

## Executar fluxos manualmente

Ao executar fluxos manualmente, você pode executar um fluxo por vez. É possível executar todo o fluxo ou o fluxo para uma saída selecionada.

Se estiver executando fluxos na criação na Web (versão 2020.4 e posteriores), o fluxo deve ser publicado no servidor para ser executado e você não pode executar outro fluxo até que o primeiro fluxo esteja concluído, mesmo em uma guia separada. Para obter mais informações, consulte [Publicar um fluxo no Tableau Server ou Tableau Cloud](https://help.tableau.com/current/prep/pt-br/prep_conductor_publish_flow.htm).

No Tableau Cloud, o número de fluxos que você pode executar em um dia também é limitado pelo administrador do site. Para obter mais informações, consulte o [Capacidade do site do Tableau Cloud](https://help.tableau.com/current/online/pt-br/to_site_capacity.htm) na ajuda do Tableau Cloud.

1. No Tableau Prep Builder ou em seu servidor, abra seu fluxo.
2. Execute um destes procedimentos:
    - No menu superior, clique em Executar ![O botão Executar fluxo aparece como uma seta voltada para a direita.](/tableau/current/pt-br/prep/pt-br/Img/prep_run_flow.png) para executar todo o fluxo ou clique na seta suspensa para selecionar uma saída de fluxo na lista.
        
        ![Um menu com opções para Criar 'Annual Regional Perform...' e Criar 'Superstore Sales.hyper'.](/tableau/current/pt-br/prep/pt-br/Img/prep_run_flow2.png)
    - No servidor, na página Explorar , clique com o botão direito ou clique em Cmd (MacOS)![O menu Mais opções é representado por 3 pontos.](/tableau/current/pt-br/prep/pt-br/Img/prep_moreoptions_icon.png) Mais ações e selecione Executar agora no menu. Isso executará todo o seu fluxo.
        
        ![O menu suspenso de uma miniatura de fluxo mostra a opção Executar agora para executar o fluxo.](/tableau/current/pt-br/prep/pt-br/Img/prep_pwa_explore_runflow.png)
    - Clique em uma etapa de Saída em seu fluxo e, no painel Saída, clique em Executar Fluxo.
        
        Se o fluxo não estiver aberto na Web, você precisará clicar em Editar fluxo para abrir seu fluxo no modo de edição e, em seguida, clicar em Publicar para publicar o fluxo ou aceitar o prompt para publicar o fluxo e clicar em Executar fluxo.
        
        ![Botão para Executar fluxo.](/tableau/current/pt-br/prep/pt-br/Img/prep_run_flow3.png)