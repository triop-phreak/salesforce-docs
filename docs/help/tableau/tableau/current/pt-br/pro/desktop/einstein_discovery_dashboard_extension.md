---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f48fa9b3798d82324f05d76123f3365dea2a70aea541ca23f8a4a7df6cb39173
title: Explorar previsões no Tableau com a extensão do painel Einstein Discovery
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/einstein_discovery_dashboard_extension.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/einstein_discovery_dashboard_extension.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 619e6401ecd6ebcb1fec5e867b81a87ddbfb13b5197815a452f8f897cf57dce4
description: Surface real-time Einstein Discovery predictions in dashboards with the dashboard extension.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Explorar previsões no Tableau com a extensão do painel Einstein Discovery

Use a extensão do painel Einstein Discovery para obter previsões em tempo real no Tableau. A extensão do painel gera previsões interativas, sob demanda, usando um modelo preditivo do Einstein Discovery sobre dados de origem na pasta de trabalho Tableau.

![Um exemplo de painel com previsões do Einstein Discovery](/tableau/current/pt-br/pro/desktop/pt-br/Img/EDpredictions_dashext_intro.gif)

Clique em marcas no painel para ver previsões dinâmicas, impulsionadores-chave e possíveis maneiras de melhorar as previsões com base em modelo preditivo do Einstein Discovery  
  

Os autores do painel podem configurar a extensão do painel para executar previsões sobre dados agregados em uma planilha, como demonstrado na imagem acima, ou usar parâmetros para permitir que os usuários do painel explorem cenários hipotéticos com base em um único conjunto de valores de entrada.

Para obter informações sobre como adicionar a extensão do painel Einstein Discovery, consulte [Adicionar e configurar a extensão do painel do Einstein Discovery](#Add) neste tópico. Consulte também [Requisitos para acesso](https://help.tableau.com/current/pro/desktop/pt-br/einstein_discovery_predictions.htm#Requirem).  
  

![Adicione e configure a extensão do painel Einstein Discovery.](/tableau/current/pt-br/pro/desktop/pt-br/Img/EDpredictions_dashext_intro_parameters.gif)

Selecione as entradas em parâmetros para ver como esses valores podem afetar as previsões

Para obter mais informações sobre o Einstein Discovery, consulte [Introdução ao Einstein Discovery](https://help.salesforce.com/s/articleView?id=sf.bi_edd_about.htm&type=5) e [Análise aprimorada com Einstein Discovery](https://help.salesforce.com/s/articleView?id=sf.bi_edd_about_analytics.htm&type=5) na ajuda do Salesforce. Você também pode expandir seu conhecimento com o [Obter insight com Einstein Discovery em](https://trailhead.salesforce.com/en/content/learn/trails/wave_analytics_einstein_discovery) [Trailhead](https://trailhead.salesforce.com/en/home).

**Observação**: o Einstein Discovery no Tableau é alimentado por [salesforce.com](https://www.salesforce.com/). Consulte seu contrato com a [salesforce.com](https://www.salesforce.com/) para obter os termos aplicáveis.

## Use a extensão do painel do Einstein Discovery

Para explorar as previsões em um painel que usa a extensão do painel Einstein Discovery, selecione diferentes marcas ou valores de parâmetros na exibição. As previsões são atualizadas com base nos dados da sua seleção.

Você pode precisar entrar na conta do Salesforce org que tem acesso à definição de previsão usada pela extensão do painel.

No Tableau Desktop, você precisará entrar na sua conta do Salesforce toda vez que usar a extensão do painel Einstein Discovery. Se o Salesforce desconectar você da sessão automaticamente, talvez seja necessário recarregar a extensão do painel (clique na seta suspensa no objeto Extensão e selecione **Recarregar**).

No Tableau Cloud e no Tableau Server, você deve fazer logon apenas uma vez se suas credenciais estiverem sendo salvas com as configurações da sua conta do Tableau.

Para obter informações relacionadas, consulte [Usar extensões de painel](https://help.tableau.com/current/online/pt-br/dashboard_extensions.htm) na ajuda do Tableau.

### Como ler as previsões do Einstein Discovery

A extensão do painel tem três seções:

- **Previsão** — O resultado previsto
- **Principais preditores**: condições que afetam o resultado previsto
- **Como melhorar isso**: ações sugeridas para melhorar o resultado previsto

  
![Um gráfico de barras que exibe o número de pedidos por nível de serviço do transportador, com as previsões do Einstein Discovery para os dados destacados.](/tableau/current/pt-br/pro/desktop/pt-br/Img/EDpredictions_explained_lg.png)

  

<table class="table--plain"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><thead><tr><th>Seção</th><th>Descrição</th><th>Exemplo</th></tr></thead><tbody><tr><td><p><b>Previsão</b></p><p>A previsão reflete o objetivo do caso de uso.</p></td><td><p>O objetivo é maximizar ou minimizar o resultado. Por exemplo, seu objetivo pode ser minimizar o tempo de envio ou maximizar a receita média de vendas por envio.</p></td><td><p><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/EDpredictions_outcome.png" alt="Previsão do Einstein Discovery mostrando uma probabilidade de 74% de entrega no prazo para 165 linhas selecionadas em uma visualização."></p></td></tr><tr><td><p><b>Principais preditores</b></p><p>Condições que afetam mais significativamente o resultado previsto, em ordem decrescente de magnitude.</p></td><td><p>Uma <b>condição</b> é um valor de dados associado a um campo.</p><p>Um <b>preditor</b> consiste em uma ou duas condições. Se duas condições forem apresentadas, elas são unidas <i>e</i> representam a interseção dessas condições.</p><p>Verde (seta para cima) indica que o preditor melhora o resultado previsto.</p><p>Vermelho (seta para baixo) indica que o preditor piora o resultado previsto.</p></td><td><p><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/EDpredictions_tp.png" alt="Lista dos principais preditores fornecida pelo Einstein Discovery."></p></td></tr><tr><td><p><b>Como melhorar isso</b></p><p>Ações sugeridas que o usuário pode adotar para melhorar o resultado previsto.</p></td><td><p>As melhorias estão associadas a fatores sobre os quais os usuários podem controlar, como o método de envio ou o nível de adesão de um assinante.</p></td><td><p><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/EDpredictions_actions.png" alt="Lista de ações sugeridas sob o título &quot;Como melhorar isso&quot;."></p></td></tr></tbody></table>

  

## Adicionar e configurar a extensão do painel do Einstein Discovery

Para configurar e usar a extensão do painel Einstein Discovery no Tableau, você precisará:

- Acesso a uma organização Salesforce org e Tableau Desktop, Tableau Server ou Tableau Cloud.
- Uma definição de previsão do Einstein Discovery implantada no Salesforce.
- Dados de origem no Tableau com campos que correspondem aos campos de modelo exigidos pela definição de previsão do Einstein Discovery.
- Uma planilha no Tableau que contém os dados de origem para a previsão.
- Planilhas adicionais que podem ser usadas como filtros no painel.
- A extensão do painel Einstein Discovery em um painel.

Para configurar e usar as previsões do Einstein Discovery no Tableau, você e qualquer pessoa que esteja visualizando previsões em uma pasta de trabalho do Tableau precisarão de licenças, acesso e permissões específicos no Salesforce e no Tableau. Para obter mais informações, consulte [Requisitos para acesso](https://help.tableau.com/current/pro/desktop/pt-br/einstein_discovery_predictions.htm#Requirem).

### Prepare o modelo e a pasta de trabalho

1. Crie e implante a definição de previsão do Einstein Discovery que você deseja usar. Você também pode usar uma definição de previsão que outra pessoa criou e implantou. Para obter mais informações, consulte [Crie, implante e gerencie modelos](https://help.salesforce.com/articleView?id=sf.bi_edd_model_about.htm&type=5)em ajuda do Salesforce.
2. Crie uma pasta de trabalho do Tableau que usa uma fonte de dados com campos que podem ser mapeados para todos os campos de modelo exigidos pela definição de previsão do Einstein Discovery.
3. Crie uma planilha que contenha os dados de origem para a extensão do painel.  
      
    Esses dados de origem devem incluir todos os campos exigidos pela definição de previsão do Einstein Discovery para prever um resultado. Além disso, os dados de origem devem corresponder à granularidade esperada pela definição de previsão do Einstein Discovery. Por exemplo, se a definição de previsão espera as vendas por pedido individual, então os dados do Tableau devem incluir campos no nível de detalhe de pedidos individuais.  
      
    - **Planilhas** aceitam previsões para várias linhas de dados (previsões em massa). A planilha pode conter os campos necessários nas divisórias de linhas ou colunas ou nas propriedades do cartão Marcas. A planilha não será visível no painel; uma exibição simples será suficiente. Por exemplo, você pode criar uma tabela de texto.  
          
        ![Tabela que mostra dados de origem para entrega do produto.](/tableau/current/pt-br/pro/desktop/pt-br/Img/EDpredictions_sourcedata_texttable.png)  
          
        Ou um gráfico de barras básico.  
          
        ![Um gráfico em branco com um eixo horizontal denominado “Quantidade de contrato anual”](/tableau/current/pt-br/pro/desktop/pt-br/Img/EDpredictions_sourcedata_barchart.png)  
          
        A planilha usada como dados de origem para o modelo não pode exceder 50.000 linhas de dados. Os campos na exibição não podem ser Nomes de medida ou Valores de medida.
    - Os **parâmetros** aceitam previsões de linha única. Para configurar a planilha, mostre os parâmetros na exibição. Você não precisa adicionar campos à exibição para esta planilha. Por exemplo:  
          
        ![Exemplo de configuração de parâmetros para dados de origem em uma planilha.](/tableau/current/pt-br/pro/desktop/pt-br/Img/EDpredictions_paramters.png)
4. Crie uma ou mais planilhas com exibições que você pode definir para **Usar como filtro** no painel.  
      
    A visualização pode utilizar um subconjunto dos campos utilizados pelo modelo. Clicar em marcas nessas exibições no painel atualizará as previsões na extensão do painel.
5. Crie o painel. Na seção **Objetos**, clique em **Flutuante**. Na seção **Planilhas**, arraste a planilha de dados de origem para a tela. Redimensione e esconda essa planilha para que os usuários não a vejam no painel. Arraste também uma ou mais planilhas para a tela visando servir como filtros no painel.  
      
    ![Exemplo de painel sendo criado com várias planilhas.](/tableau/current/pt-br/pro/desktop/pt-br/Img/EDpredictions_dashbrd_sheets.png)  
      
    No menu de objeto Planilha, defina pelo menos uma planilha com uma visualização para **Usar como filtro**.
    
    ![Um gráfico de barras mostra o desempenho pontual de vários fornecedores, com a opção Usar como filtro destacada.](/tableau/current/pt-br/pro/desktop/pt-br/Img/EDpredictions_useasfilter.png)

### Configurar a extensão

1. Na seção **Objetos**, selecione **Flutuante** e arraste o objeto **Extensão** para a tela do painel. Na Galeria do Tableau Exchange, selecione **Einstein Discovery**.  
      
    Faça logon na sua conta do Salesforce. Depois de fazer logon, uma página da Web é aberta perguntando se você deseja permitir que sua conta do Salesforce acesse o Tableau. Clique em **Permitir** para continuar e, em seguida, feche a guia resultante no seu navegador.  
      
    No Tableau Desktop, você precisará entrar na sua conta do Salesforce toda vez que usar a extensão do painel Einstein Discovery. Se o Salesforce desconectar você da sessão automaticamente, talvez seja necessário recarregar a extensão do painel (clique na seta suspensa no objeto Extensão e selecione **Recarregar**). Essa configuração de saída de tempo é configurável. Para obter mais informações, consulte [Editar configurações de sessão em perfis](https://help.salesforce.com/articleView?id=sf.users_profiles_session.htm&type=5) na ajuda do Salesforce.  
      
    No Tableau Cloud e no Tableau Server, você deve fazer logon apenas uma vez se suas credenciais estiverem sendo salvas com as configurações da sua conta do Tableau.
2. Configurar a extensão de painel.  
      
    Para obter a **Definição de previsão**, clique em _Pesquisar previsões_ e selecione o nome de um modelo de previsão implantado no Salesforce.  
      
    Selecione **Planilha** ou **Parâmetros** como os dados de origem das previsões. A planilha fornece previsões baseadas em uma marca selecionada com valores agregados. Os parâmetros aceitam análises preditivas interativas e hipóteses em um único conjunto de valores de entrada.  
      
    Para obter a **Planilha**, clique em **Selecionar uma opção** e selecione o nome da planilha com os dados de origem. Para obter os **Parâmetros**, nenhuma outra configuração é necessária.  
      
    ![Formulário para escolher definições de previsão e fontes de dados.](/tableau/current/pt-br/pro/desktop/pt-br/Img/EDpredictions_settings1.png)  
      
    Clique em **Prosseguir**.
3. Mapeie os campos do modelo para os campos na planilha. A extensão mapeará automaticamente os campos com base em nomes, quando possível.  
      
    Para adicionar ou alterar mapeamentos, clique na caixa de pesquisa ao lado de um campo de previsão e selecione um nome na lista de campos ou parâmetros disponíveis da planilha.  
      
    ![Para adicionar ou alterar mapeamentos, clique na caixa de pesquisa ao lado de um campo de previsão e selecione um nome na lista de campos ou parâmetros disponíveis da planilha.](/tableau/current/pt-br/pro/desktop/pt-br/Img/EDpredictions_dashext_settings2.gif)  
      
    Você deve mapear todos os campos para continuar até o próximo conjunto de configurações. Se você não visualizar um campo correspondente listado, [tente seguir essas etapas de solução de problemas](#Troubleshooting).  
      
    Clique em **Próximo** para continuar.
4. Selecione as opções de como as previsões são exibidas.  
      
    ![Um formulário para definir configurações de previsão.](/tableau/current/pt-br/pro/desktop/pt-br/Img/EDpredictions_settings3.png)  
      
    **Rótulo de previsão**: clique no campo e digite um rótulo que represente o resultado que você está prevendo, por exemplo, _Probabilidade de entrega no prazo_. O nome do modelo implantado é exibido por padrão.  
      
    **Unidade de pontuação de predição**: digite um símbolo ou texto que indique a unidade para a pontuação de previsão. Por exemplo, %. Se a unidade for exibida antes da pontuação, selecione **Unidade precede a pontuação**. Por exemplo, um símbolo de moeda (como $) precederia uma quantia em moeda.  
      
    **Agregação**: especifique como deseja agregar os registros selecionados (**Média**, **Mediana** ou **Soma**) na planilha de dados de origem. O Tableau agrega seus dados selecionados em um único conjunto de valores, que ele submete à definição de previsão do Einstein Discovery como entrada. A granularidade deve corresponder à granularidade esperada para o modelo.  
      
    **Principais preditores**: especifique se exibirá preditores superiores que afetam a previsão. Você também pode especificar o número de principais preditores exibidos e se os valores de impacto são exibidos ao lado de cada preditor.  
      
    **Principais melhorias**: especifique se deve exibir informações sobre as maneiras de melhorar a probabilidade do resultado previsto. Você também pode especificar o número de melhorias exibidas e se os valores de impacto são exibidos ao lado de cada melhoria. Para o **percentual de limite de melhoria**, especifique um número percentual (0-99) para exibir melhorias somente se melhorarem a previsão por esse percentual.  
      
    **Mostrar avisos de previsão**: especifique se deve mostrar avisos sobre o modelo preditivo, como valores perdidos em campos exigidos ou valores fora dos limites.  
      
    Para começar, considere mostrar tudo e, em seguida, refinar o que você acaba compartilhando com o seu público de painel.
5. Clique em **Concluído**. O Tableau envia os dados imediatamente para a definição de previsão do Einstein Discovery e, em seguida, exibe o resultado.
6. No painel, certifique-se de que pelo menos uma planilha esteja definida para **Usar como filtro**. Todas as planilhas no painel definidas para **Usar como filtro** conduzirão a extensão para atualizar as previsões com base na seleção atual.

Teste seu painel clicando e selecionando diferentes marcas e áreas no painel (ou selecionando diferentes valores de parâmetros) para ver qual resultado o Einstein Discovery prevê para esse subconjunto dos dados.

![O painel exibe previsões dinâmicas, impulsionadores-chave e possíveis maneiras de melhorar as previsões com base em um modelo preditivo do Einstein Discovery.](/tableau/current/pt-br/pro/desktop/pt-br/Img/EDpredictions_dashext_intro.gif)

Salve a pasta de trabalho no Tableau Cloud ou no Tableau Server. Ou, publique o painel do Tableau Desktop no site do Tableau Cloud ou Tableau Server para compartilhá-lo com mais pessoas. Explorers e Viewers com acesso à mesma organização Salesforce e uma licença Einstein Discovery no Tableau, uma licença Tableau CRM Plus ou uma licença Einstein Forecasts poderão usar a extensão.

## Mapeamento de campo de solução de problemas

Se um campo que você espera usar não estiver na lista de campos disponíveis, talvez seja necessário verificar o tipo de dados para o campo no Tableau.

O Einstein Discovery e o Tableau nem sempre reconhecem dimensões, medidas e tipos de dados da mesma forma, então pode ser necessário alterar o tipo de dados e a função (dimensão ou medida) no painel de dados da planilha para combinar com a forma de interpretação do campo pelo Einstein Discovery.

1. Feche a janela **Extensão: Einstein Discovery**.
2. Vá para a planilha de dados de origem. No painel Dados, altere o tipo de dados e a função de um campo problemático no Tableau para corresponder ao tipo de dados de campo do Einstein Discovery e à função nas configurações de mapeamento. Depois de alterar o tipo ou função de dados, você precisará substituir campos incorretos na exibição pelos campos atualizados do painel Data.
3. No painel, clique no menu suspenso para a extensão e selecione **Configurar**. Vá para as configurações de mapeamento de campo e selecione os campos da lista.
4. Se você ainda não visualizar os campos que espera na lista, volte para a planilha de dados de origem. Remova os campos que faltam para mapeamento do cartão Marcas ou das divisórias de Linhas ou Colunas.  
      
    Em seguira, arraste os campos ausentes do painel Dados até Detalhe no cartão Marcas.
5. Repita a etapa 3 para selecionar os campos para mapeamento.