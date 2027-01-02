---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f89dc4121b8b09a755c010306da1f1afafa7e78ac88e3970a3456b4925b606d9
title: Adicionar previsões do Einstein Discovery ao seu fluxo
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/prep/prep_predictions.md
canonical_url: https://help.tableau.com/current/prep/pt-br/prep_predictions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7f4d95bd4b59010cdc95371797089419caa9198363c97e95140fa8139df4d503
description: Add Einstein Discovery predictions to a Tableau Prep flow.
---
[Pular para o conteúdo principal](#main-content)

# Adicionar previsões do Einstein Discovery ao seu fluxo

_Com suporte no Tableau Prep Builder versão 2021.1.3 e posterior e na Web no Tableau Cloud e Tableau Server versão 2021.2.0 e posterior._

Use modelos oferecidos pelo Einstein Discovery fazer previsões em massa para os dados em seu fluxo. As previsões podem ajudar você a tomar decisões bem fundamentadas e adotar ações para melhorar os resultados da sua empresa.

Ao aplicar esses modelos, um novo campo para resultados previstos (na forma de pontuações de probabilidade ou médias estimadas) é automaticamente adicionado ao seu fluxo. Você também pode incluir os principais preditores e os principais campos de melhorias em seus dados de fluxo, selecionando essas opções ao aplicar seu modelo. Os principais preditores mostram os fatores que contribuíram de forma mais significativa para a previsão. As principais melhorias mostram ações sugeridas a serem tomadas para melhorar o resultado previsto.

Por exemplo, para prever a retenção de funcionários, é possível criar um modelo usando dados históricos (dos quais você já sabe o resultado) no Einstein Discovery. Em seguida, aplicar esse modelo ao conjunto de dados em seu fluxo e gerar o resultado previsto. Os resultados de previsão são aplicados no nível de linha, ajudando você a detalhar mais a análise no Tableau.

Se você precisar aplicar vários modelos ao conjunto de dados, poderá incluir várias etapas de previsão em seu fluxo. Cada etapa de previsão aplica um único modelo de previsão ao fluxo. A partir da versão 2021.2, você pode entrar em vários servidores Einstein Discovery em um único fluxo para escolher os modelos de que precisa. As versões anteriores restringem você a um único servidor Einstein Discovery por fluxo.

**Observação**: você deve ter uma licença do Salesforce e conta de usuário configurada para acessar o Einstein Discovery e usar esse recurso. Consulte [Pré-requisitos](#Prerequisites)para obter mais informações.

## O que é Einstein Discovery?

O Einstein Discovery aumenta a inteligência de negócios com modelagem estatística e aprendizado de máquina supervisionado para identificar, obter e visualizar insights sobre os dados de suas atividades. Ele rapidamente filtra milhões de linhas de dados para encontrar correlações importantes, prever resultados e sugerir maneiras de melhorar esses resultados previstos.

Para obter mais informações sobre o Einstein Discovery, consulte [Introdução ao Discovery](http://pages.mail.salesforce.com/gettingstarted/analytics-cloud/einstein-data-discovery/) e [Explicar, prever e agir com o Einstein Discovery](https://help.tableau.com/current/prep/pt-br/%3Chttp://Explain, Predict, and Take Action with Einstein Discovery in Salesforce>) na ajuda do Salesforce. Você também pode expandir seu conhecimento com o [Obter insight com Einstein Discovery em](https://trailhead.salesforce.com/en/content/learn/trails/wave_analytics_einstein_discovery)[Trailhead](https://trailhead.salesforce.com/en/home).

**Observação**: o Einstein Discovery no Tableau é alimentado por [salesforce.com](https://www.salesforce.com/). Consulte seu contrato com a [salesforce.com](https://www.salesforce.com/) para obter os termos aplicáveis.

## Pré-requisitos

Para configurar e usar as previsões do Einstein Discovery em seu fluxo, você precisa de certas licenças, acesso e permissões no Salesforce e no Tableau.

#### Requisitos do Salesforce

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">requisito</th><th class="table--plain" style="text-align: left;">description</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Licença do Salesforce</b></p></td><td class="table--plain"><p>Uma das seguintes licenças:</p><ul><li>Licença Einstein Discovery no Tableau</li><li>Licença Tableau CRM Plus</li><li>Licença Einstein Predictions</li></ul><p>Essas licenças estão disponíveis por um custo extra.</p></td></tr><tr><td class="table--plain"><p><b>Conta de usuário do Salesforce</b></p></td><td class="table--plain"><p>Conta configurada para acessar o Einstein Discovery.</p><p>Se você usar a licença do Einstein Discovery no Tableau, sua conta de usuário deve ter a permissão do sistema de <b>Exibir recomendações do Einstein Discovery via API Connect</b> atribuída a ela.</p><p>Se você usar a licença Tableau CRM Plus ou Einstein Predictions:</p><ul><li>Para obter previsões usando modelos do Einstein Discovery já implantados, a conta deve ter a permissão do <b>sistema Detecção Einstein Discovery Recommendations</b> atribuída a ela. </li><li>Para criar, implantar e gerenciar previsões no Einstein Discovery, a conta deve ter a <b>Permissão de gerenciamento do Einstein Discovery</b> atribuída a ela. </li></ul><p>Para configurar as contas de usuário, consulte <a href="https://help.salesforce.com/articleView?id=sf.bi_edd_help_setup.htm&amp;type=5" target="_blank" title="Link para o tópico de ajuda Configurar o Einstein Discovery no Salesforce." alt="Link to Set Up Einstein Discovery help topic in Salesforce help.">Configurar o Einstein Discovery</a> na ajuda do Salesforce.</p></td></tr><tr><td class="table--plain"><p><b>Configurações do administrador</b></p></td><td class="table--plain"><p>Os administradores da Salesforce precisarão:</p><ul><li><b>Extensões do Tableau Prep</b>: configure o Salesforce para <a href="https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm" target="_blank">criar um aplicativo cliente externo</a> (recomendado) ou <a href="https://help.salesforce.com/articleView?id=sf.connected_app_create.htm&amp;type=5" target="_blank">criar um aplicativo conectado</a> (obsoleto) para o Tableau Server (<a href="https://help.salesforce.com/articleView?id=sf.connected_app_create_basics.htm&amp;type=5" target="_blank">básico</a>). Obrigatório apenas para Tableau Server.</li></ul></td></tr></tbody></table>

#### Requisitos do Tableau Prep

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">requisito</th><th class="table--plain" style="text-align: left;">description</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Licença e permissões do Tableau Prep</b></p></td><td class="table--plain"><p>Licença Creator.</p><p>Como Creator, você precisa ser capaz de entrar na conta da organização Salesforce para acessar definições de previsão e adicionar modelos ao seu fluxo.</p></td></tr><tr><td class="table--plain"><p><b>Conta de usuário do Tableau</b></p></td><td class="table--plain"><p>No Tableau Server e no Tableau Cloud 2021.2 e posteriores, os usuários podem salvar as credenciais da conta de usuário do Salesforce junto com a conta de usuário do Tableau.</p><p>Para obter mais informações sobre como se conectar a dados do Salesforce, consulte <a href="https://help.tableau.com/current/prep/pt-br/prep_connect.htm#salesforce_data" class="xref">Conectar aos seus dados do Salesforce</a>.</p></td></tr><tr><td class="table--plain"><b>Configurações do administrador</b></td><td class="table--plain"><p>Os administradores do Tableau Server precisarão configurar o Tableau Server para se integrar ao Einstein Discovery para Tableau Prep. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server/pt-br/config_einstein_extensions.htm#einstein-discovery-tableau-prep-extensions" target="_blank">Configurar integração do Einstein Discovery</a> na ajuda do Tableau Server.</p></td></tr></tbody></table>

## Adicionar dados de previsão ao fluxo

**Observação**: na versão 2021.1.4, os fluxos que incluem etapas de previsão podem ser executados manualmente no Tableau Prep Builder.

Para aplicar as previsões do Einstein Discovery ao seu fluxo, você precisará:

- Acesso a uma organização Salesforce.
- Acessar uma organização do Tableau Prep Builder versão 2021.1.3 ou posterior.
- Se estiver criando ou executando fluxos na Web, acesse o Tableau Cloud ou Tableau Server versão 2021.2 ou posterior que foi habilitado para previsões do Einstein Discovery.
- Um modelo de previsão do Einstein Discovery implantado no Salesforce.
- Dados de origem no Tableau Prep com campos que correspondem aos campos de modelo exigidos pelo modelo de previsão do Einstein Discovery.

1. Abra o Tableau Prep e se conecte a uma fonte de dados.
2. Aplique todas as operações de limpeza, conforme necessário.
3. Clique no ícone de adição ![Um botão com um sinal de mais.](/tableau/current/pt-br/prep/pt-br/Img/prep_addicon.png) e selecione Previsão no menu Adicionar.
    
    ![Um menu de linha de fluxo do Tableau Prep é aberto, e a opção Previsão é selecionada.](/tableau/current/pt-br/prep/pt-br/Img/prep_predictions_menu.png)
4. No painel Previsão da guia Configurações, execute um dos seguintes procedimentos, dependendo da versão:
    
    - **Versão 2021.2 e posterior**: no menu suspenso Conexão, conecte-se ao servidor Salesforce ou selecione-o na lista se já tiver uma conexão estabelecida.
        
        ![A guia Configurações é selecionada, e o menu Conexão é aberto. O Salesforce é selecionado.](/tableau/current/pt-br/prep/pt-br/Img/Prep_predictions_select_connection.png)
    - **Versão 2021.1.4 e anterior**: clique em Conectar-se ao Einstein Discovery.
        
        ![Uma mensagem de erro solicita que você insira as credenciais do Salesforce para se conectar ao Einstein Discovery.](/tableau/current/pt-br/prep/pt-br/Img/prep_predictions_signin.png)
    
    Ao se conectar pela primeira vez, uma página da Web é aberta, pedindo que você faça login na sua conta do Salesforce. Depois de fazer login, uma página da Web é aberta perguntando se você deseja deixar o Tableau acessar seus dados do Salesforce. Clique em **Permitir** para continuar e, em seguida, feche a guia resultante no seu navegador.
5. Clique em Selecionar definição de previsão. Isso abre a lista de modelos implantados aos quais você tem acesso. Os modelos são criados e implantados no Salesforce usando o Einstein Discovery. Para obter mais informações sobre modelos preditivos, consulte [Sobre modelos](https://help.salesforce.com/articleView?id=sf.bi_edd_model_about.htm&type=5) na ajuda do Salesforce.
    
    ![A tela Previsão é definida na guia Configurações. O botão Selecionar definição de previsão é selecionado.](/tableau/current/pt-br/prep/pt-br/Img/prep_predictions_definition1.png)
6. Na caixa de diálogo Definições de previsão, selecione a definição de previsão que mapeia o conjunto de dados. Para gerar resultados previstos usando seus dados de fluxo, todos os campos do modelo devem mapear para um campo de fluxo correspondente.
    
    ![A caixa de diálogo Definições de previsão mostra uma tabela de definições. Previsão de retenção de funcionários é selecionada.](/tableau/current/pt-br/prep/pt-br/Img/prep_predictions_definition2.png)
7. Na seção Opções, selecione até três preditores e melhorias principais para incluir em seus dados de fluxo. Estes são dados suplementares que você pode adicionar ao seu fluxo.
    
    - Os principais preditores indicam quais fatores contribuíram mais para o resultado previsto.
    - As principais melhorias sugerem ações a serem tomadas para melhorar o resultado previsto.
    
    ![Na guia Configurações, as caixas de seleção Principais preditores e Principais melhorias são selecionadas no cabeçalho Opções.](/tableau/current/pt-br/prep/pt-br/Img/prep_predictions_options.png)
8. Na seção Campos de mapa, mapeie seus campos de fluxo para seus campos de modelo.
    
    - Todos os campos de modelo devem ser mapeados para um campo de fluxo correspondente.
    - Os nomes de campo com correspondência exata são mapeados automaticamente.
    - Você não pode mapear o mesmo campo de fluxo para vários campos de modelo.
    - Os tipos de dados de modelo e fluxo de campo devem coincidir.
        
        Se o campo de fluxo for atribuído a um tipo de dados diferente, você precisará alterá-lo para corresponder ao tipo de dados atribuído ao campo modelo.
        
        Para alterar o tipo de dados, na seção Campos de mapa, basta clicar no tipo de dados para o campo de fluxo e selecionar o novo tipo de dados no menu. Em seguida, você pode alterar o tipo de dados de volta em uma etapa de limpeza subsequente.
        
        Para obter mais informações sobre a mudança de tipos de dados, consulte [Consultar os tipos de dados atribuídos aos seus dados](https://help.tableau.com/current/prep/pt-br/prep_explore.htm#reviewdatatypes).
    
    ![Opções de Campos de mapa, incluindo dimensões e medidas.](/tableau/current/pt-br/prep/pt-br/Img/prep_predictions_map_fields.png)
9. Para aplicar suas configurações e executar o modelo em seus dados, clique em Aplicar. Os resultados de predição no painel Perfil e na grade de dados.
    
    Se você alterar qualquer configuração, poderá clicar em Aplicar novamente para executar novamente o modelo com suas alterações. Se você deixar a etapa Previsão antes de clicar em Aplicar, o modelo não será executado e suas alterações serão perdidas.
    
    ![O fluxo do Tableau Prep Builder mostra uma previsão adicionada ao fluxo.](/tableau/current/pt-br/prep/pt-br/Img/prep_predictions_results.png)

### Revendo seus resultados

Depois de aplicar o modelo preditivo aos seus dados de fluxo, você pode gerar a saída de fluxo e usar a nova fonte de dados para analisar os resultados previstos no nível de linha no Tableau. Para entender os resultados do modelo de previsão, analisaremos um exemplo.

Neste tópico, aplicamos o modelo de Previsão de retenção de funcionários aos dados de nossos funcionários no Tableau Prep para obter uma pontuação de probabilidade de um funcionário permanecer na empresa.

Isso nos deu os seguintes resultados:

![Uma tabela com um campo selecionado na coluna ID do funcionário.](/tableau/current/pt-br/prep/pt-br/Img/prep_predictions_results2.png)

Vejamos o que esses resultados nos dizem sobre o Funcionário 2:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pergunta</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Previsão</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">Onde é isso?</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Qual a probabilidade desse funcionário permanecer?</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">O Einstein Discovery prevê que há 81,38% de chance de permanência.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Campo de previsão</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Quais fatores afetam esse resultado?</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Os anos com o atual gerente reduzem a chance desse funcionário ficar em 2,2%.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Campo de preditor 1 (preditor superior)</p><p>Impacto de preditor 1 (impacto percentual do preditor superior)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">O que pode melhorar esse resultado previsto?</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">O aumento da taxa mensal do funcionário entre 4923 e 5725 aumenta em 3,86% a probabilidade de o funcionário permanecer.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Campo de melhoria 1 (melhoria superior)</p><p>Impacto de melhoria 1 (impacto percentual de fazer a mudança sugerida)</p></td></tr></tbody></table>