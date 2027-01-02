---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4dd2f6270dac6555081e7490bcc379842b0268c9c07b99f75682ef37090c96d0
title: Passar expressões com extensões de análise
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/r_connection_manage.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/r_connection_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ec65a59b73faef9a3d829d4d85b1a540dbd77f078299ec78617c03426cd61333
description: Configure analytics extensions and pass expressions using SCRIPT functions.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Passar expressões com extensões de análise

A partir da versão 2021.2, você pode criar várias conexões de extensões de análise para cada site.As versões anteriores a 2021.2 são limitadas a uma única extensão de análise para qualquer site.

Após criar uma conexão com uma extensão de análise, você se comunicará com seu serviço externo por meio de campos calculados.Cada campo calculado usa as [Funções SCRIPT para expressões](#SCRIPT), operando como um cálculo de tabela.

**Importante:** a partir da versão 2026.3.0, as novas conexões Rserve usam HTTP por padrão em vez de TCP.Ainda é possível configurar conexões Rserve via TCP e, embora atualmente não haja uma data de descontinuação para conexões TCP, elas _serão_ descontinuadas com o tempo.

Após a descontinuação, todas as conexões com o Rserve exigirão HTTP.Recomendamos migrar suas conexões Rserve TCP existentes para HTTP antes da descontinuação.Se fizer isso agora, não precisará fazer alterações adicionais quando o Rserve TCP estiver totalmente descontinuado.Para obter detalhes sobre como alternar uma conexão Rserve existente de TCP para HTTP, consulte Migrar conexões Rserve de TCP para HTTP na documentação do [Tableau Cloud](https://help.tableau.com/current/online/pt-br/rserve_tcp_to_http.htm) ou do Tableau Server ([Windows](https://help.tableau.com/current/server/pt-br/rserve_tcp_to_http.htm) | [Linux](https://help.tableau.com/current/server-linux/pt-br/rserve_tcp_to_http.htm)).

## Configurar uma extensão de análise

O Tableau aceita conexões com extensões de análise por meio de um conjunto de funções SCRIPT.Antes de passar qualquer função SCRIPT para as extensões de análise, você precisa configurar a conexão com o serviço.

1. No Tableau Desktop, clique no menu Ajuda e selecioneConfigurações e Desempenho > Gerenciar conexão de extensão de análise.Selecione a extensões de análise à qual deseja se conectar.As conexões MATLAB são gerenciadas pela API de extensão de análise.
    
    ![Uma caixa de diálogo de possíveis tipos de conexão, incluindo tabpy, Einstein Discovery, Rserve e API de Extensão do Analytics](/tableau/current/pt-br/pro/desktop/pt-br/Img/external_analytics_01.png)
2. Selecione e configure seu serviço de análise.
    
    <table style="width: 100%;"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>Se você estiver usando <span class="uicontrol">o Einstein Discovery</span>, selecione Ativar.Seu navegador padrão será aberto, permitindo que você autorize a conexão com o Salesforce.Depois de conectar, vá para a seção <a href="#Einstein" class="xref">Einstein Discovery</a> deste tópico de ajuda para continuar.</td><td>Para todos os outros serviços (Tabpy, Matlab e Rserve), uma das caixas de diálogo a seguir aparecerá.Observe que as conexões Rserve a partir da versão 2026.3.0 usam HTTP por padrão, mas oferecem a opção de usar o TCP mais antigo.</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/external_analytics_05.png" alt="Uma caixa de diálogo com uma mensagem para conectar ao Einstein Discovery."></td><td><img src="https://help.tableau.com/current/pro/desktop/pt-br/Img/external_analytics_04.png" alt="Formulário Gerenciar conexão de extensão de análise."></td></tr></tbody></table>
3. Insira ou selecione um nome de servidor usando um domínio ou um endereço IP.
    
    Se o servidor estiver usando a criptografia SSL, selecione a opção Exigir SSL.O Tableau lerá os certificados instalados no armazenamento de chaves do sistema operacional para estabelecer a conexão segura.
    
    Observação: o Tableau só é compatível com certificados de codificação PEM ao se conectar ao TabPy ou Rserve.
4. Especifique uma porta.
    - A porta 6311 é a padrão para servidores Rserve com texto sem formatação.
    - A porta 4912 é a padrão para servidores Rserve com criptografia SSL.
    - A porta 9004 é a padrão para TabPy.
5. Clique em Testar conexão.
6. Clique em Salvar.

Caso nenhuma conexão possa ser estabelecida, uma mensagem de erro é exibida.Clique em Mostrar detalhes na mensagem para ver todas as informações de diagnóstico retornadas pelo servidor.

### Configurar extensões do Analytics na criação da Web

Ao usar Tableau Cloud criação de sites, selecione Análise \> Extensão do Analytics > Gerenciar conexão....

Selecione o tipo de conexão que deseja fazer e preencha as informações de conexão necessárias.

![a caixa de diálogo de edição de conexão para tabpy](/tableau/current/pt-br/pro/desktop/pt-br/Img/analytics-extensions-edit-connection.png)

- Para o Tableau Server, consulte "Configurar conexão com extensão de análise"[(Windows](https://help.tableau.com/current/server/pt-br/config_r_tabpy.htm) | [Linux](https://help.tableau.com/current/server-linux/pt-br/config_r_tabpy.htm)).

### Usando extensões do Analytics na criação da Web

Para usar uma extensão de análise, selecione Análise \> Extensão do Analytics > Explorador de Funções Personalizadas... em seguida, escolha a extensão do Analytics que deseja usar para a pasta de trabalho.Apenas uma extensão de análise pode ser usada por pasta de trabalho.

![A caixa de diálogo Conexões de extensões do Analytics mostrando uma conexão tabpy sendo escolhida](/tableau/current/pt-br/pro/desktop/pt-br/Img/analytics-extensions-choose-connection.png)

## Funções SCRIPT para expressões

Uma série de quatro funções SCRIPT está disponível para passar expressões às extensões de análise e obter um resultado.As funções são:

- `SCRIPT_BOOL`
- `SCRIPT_INT`
- `SCRIPT_REAL`
- `SCRIPT_STR`

Consulte [Funções SCRIPT\_](https://help.tableau.com/current/pro/desktop/pt-br/functions_functions_tablecalculation.htm#SCRIPTfunc) para ver detalhes e exemplos.

Como a conexão com uma extensão de analítica envolve alguma sobrecarga de rede, geralmente é mais eficiente transmitir todos os dados de uma vez, em vez de valores de linha individuais, sempre que possível.Por exemplo, se você definir o endereçamento como Célula (ao clicar no campo na exibição e escolher Computar junto > Célula), o Tableau fará uma chamada separada por linha (criada por cada marca na visualização) para a extensão de análise.Dependendo do tamanho dos dados, isso pode resultar em um grande número de chamadas individuais.

**Observação**: as chamadas esperam que uma única coluna seja retornada com o mesmo número de linhas que foram enviadas para a função.

A maneira mais fácil de garantir que chamadas eficientes sejam feitas para a extensão de análises é navegar para Editar cálculo da tabela e selecionar Dimensões específicas, em seguida, marque a caixa ao lado de cada dimensão para colocá-la no endereçamento.Isso irá gerar uma única chamada de extensão de análises para toda a visualização.Qualquer dimensão deixada desmarcada será particionada, gerando uma chamada separada para cada membro na visualização.Se houver muitas marcas na visualização, pode ser vantajoso selecionar Pausar atualizações automáticas enquanto seleciona as dimensões para evitar execuções frequentes do cálculo antes de ele ser corretamente calculado.

![](/tableau/current/pt-br/pro/desktop/pt-br/Img/r_extentions_IMG.png)

## Consulte diretamente modelos de análise externos

Uma série de quatro funções pode consultar diretamente um modelo implantado em sua extensão de análise.Isso pode evitar que você tenha que escrever cálculos longos em uma função de script.Em conjunto, são conhecidos como funções `MODEL_EXTENSION`, e assim como as funções Script mencionadas acima, existem quatro iterações:

- `MODEL_EXTENSION_BOOL`
- `MODEL_EXTENSION_INT`
- `MODEL_EXTENSION_REAL`
- `MODEL_EXTENSION_STR`

As quatro funções diferem apenas pelos valores que retornam.Uma função `MODEL_EXTENSION_BOOL` retorna um valor booliano, por exemplo.Para usar as funções MODEL\_EXTENSION, você precisa ter um modelo implantado em seu serviço de análise externa e o serviço de análise externa deve permitir consultas diretas desse modelo.

Observação: atualmente, apenas os modelos TabPy aceitam as funções MODEL\_EXTENSION.

### Partes da função MODEL\_EXTENSION

![](/tableau/current/pt-br/pro/desktop/pt-br/Img/r_extentions_IMG_4.png)

**A.**O modelo que você está invocando.O nome do modelo deve corresponder ao modelo implementado.  
**B.**As entradas do modelo.Converse com seu administrador para saber quais entradas são esperadas pelo modelo que você está usando.  
**C.**Os valores passados do Tableau para o modelo.

Consulte [Funções de cálculo de tabela](https://help.tableau.com/current/pro/desktop/pt-br/functions_functions_tablecalculation.htm) para ver detalhes e exemplos.

Como as funções SCRIPT são de cálculos de tabela, os conceitos de endereçamento e particionamento são aplicáveis.(Para obter uma explicação desses conceitos, consulte [Noções básicas: endereçamento e particionamento](https://help.tableau.com/current/pro/desktop/pt-br/calculations_tablecalculations.htm#Basics).)O Tableau faz uma chamada para uma extensão de análise por partição.Isso significa que para cada dimensão em que o cálculo está particionado, uma chamada será feita para cada membro dessa dimensão presente na visualização.Por esse motivo, é recomendável colocar dimensões no endereçamento, a menos que o particionamento seja necessário.

## TabPy

Python é uma linguagem de programação de alto nível amplamente utilizada para programação geral.Ao enviar comandos Python para uma extensão de análise, você poderá prever a rotatividade de clientes ou realizar uma análise de sentimento.

O Tableau Python Server (TabPy) faz parte da faixa em expansão do Tableau de opções de extensibilidade.Para instalar o TabPy, visite esta [página do GitHub](https://github.com/tableau/TabPy).Para ler mais sobre as possibilidades do Python no Tableau, consulte [Criar aplicativos de análises avançadas com o TabPy](https://www.tableau.com/pt-br/about/blog/2017/1/building-advanced-analytics-applications-tabpy-64916).

### Explorador de funções personalizadas para modelos implantados

Os modelos implantados podem conter informações de esquema que incluem uma descrição, o tipo de argumentos que eles aceitam, qual é sua saída e documentação semelhante.O Explorador de funções personalizadas pode ler esse esquema e fornecer documentação de momento específico para aqueles que usam o modelo.

Por exemplo, um modelo implantado `translateToEnglish` pode parecer assim:

"translateToEnglish": {
			"description": "Translates a given input to English",
			"type": "model",
			"version": 2,
			"dependencies": \[\],
			"target": null,
			"creation\_time": 1726765000,
			"last\_modified\_time": 1726777904,
			"schema": "{'input': {'type': 'object', 
				'properties': {'phrase': {'type': 'string', 'description': 'phrase which we would like to translate'}}, 
				'required': \['phrase'\]}, 
				'sample': {'phrase': 'Danke'}, 
				'output': {'type': 'string', 'description': 'translated phrase'}}",
		"is\_public": true

O Explorador de funções personalizadas exibe essas informações e mostra ao usuário exatamente para que serve o modelo e o que precisa ser atualizado para trazer seus dados.

![O Explorador de funções personalizadas mostrando a descrição, entradas, saídas e sintaxe de um modelo implantado](/tableau/current/pt-br/pro/desktop/pt-br/Img/custom_function_explorer.png)

#### Usar o Explorador de funções personalizadas

Pode ser necessário executar algumas ou todas essas etapas, dependendo da sua configuração atual:

1. Implante um servidor TabPy.Consulte a [Documentação do TabPy no GitHub](https://github.com/tableau/TabPy/blob/master/docs/tabpy-tools.md#deploying-a-function) para obter mais detalhes.
    - **Observação**: o explorador de funções personalizadas requer o TabPy versão 2.12.2 ou posterior.Para atualizar sua versão do TabPy, consulte o [Documentação do GitHub](https://github.com/tableau/TabPy/blob/master/docs/server-install.md).
2. Inicie um servidor Tabpy com um modelo implantado.
3. No Tableau, ative a conexão de extensão do Analytics.
    - No Tableau Desktop: menu Ajuda > Configurações e desempenho > Gerenciar conexão de extensão do Analytics...
    - Na Web: menu Análise > Extensões do Analytics > Explorador de funções personalizadas
4. Entre o **Nome do host** e a **Porta**.

Quando estiver em uma pasta de trabalho com uma conexão de dados e extensões do Analytics conectadas a uma instância do TabPy em execução, você poderá usar o Explorador de funções personalizadas:

1. Em uma planilha com a fonte de dados já conectada, vá para o menu Análise > Explorador de funções personalizadas da extensão do Analytics (na Web, Análise > Extensões do Analytics > Explorador de funções personalizadas...).
2. Selecione o que você deseja e clique no botão Copiar para a área de transferência.

- Somente modelos com o parâmetro `is_public=True` aparecem na lista.Esse parâmetro é False por padrão.Modelos onde `is_public=False` ainda estão disponíveis para uso como cálculos de extensão de modelo, eles apenas não aparecem no Explorador de funções personalizadas.
- Se o Explorador de funções personalizadas parecer vazio ou não tiver um modelo implantado que você deseja usar, verifique se `is_public` é definido como True para o modelo implantado.Consulte a [Documentação do TabPy no GitHub](https://github.com/tableau/TabPy/blob/master/docs/tabpy-tools.md#deploying-a-function) para obter mais detalhes.
- Se um modelo implantado não tiver um esquema, o Explorador de funções personalizadas será menos útil, mas ainda terá a opção **Copiar para a área de transferência**.

4. Crie um novo cálculo e, para a função, cole a sintaxe copiada para a área de transferência.
5. Substitua qualquer espaço reservado de **Campo de entrada** com o campo na sua fonte de dados que você gostaria de usar no modelo.
    - Observe que, assim como em todos os cálculos de tabela, você precisará agregar a entrada.Para cadeia de caracteres, MIN, MAX e ATTR são agregações possíveis.

Einstein Discovery

O Einstein Discovery é uma ferramenta de análise eficiente no Salesforce que usa o aprendizado de máquina para fornecer insights e previsões.O Einstein Discovery requer a licença Einstein Analytics Plus, a licença Tableau CRM Plus ou a licença Einstein Predictions, que estão disponíveis por um custo extra.Para obter informações relacionadas, consulte [Requisitos para acesso](https://help.tableau.com/current/pro/desktop/pt-br/einstein_discovery_predictions.htm#Requirem).

Para obter mais informações sobre o Einstein Discovery, consulte [Introdução ao Discovery](http://pages.mail.salesforce.com/gettingstarted/analytics-cloud/einstein-data-discovery/) e [Explicar, prever e agir com o Einstein Discovery](https://help.tableau.com/current/pro/desktop/pt-br/%3Chttp://Explain, Predict, and Take Action with Einstein Discovery in Salesforce>) na ajuda do Salesforce.Você também pode expandir seu conhecimento com o [Obter insight com Einstein Discovery em](https://trailhead.salesforce.com/en/content/learn/trails/wave_analytics_einstein_discovery)[Trailhead](https://trailhead.salesforce.com/en/home).

**Observação**: o Einstein Discovery no Tableau é alimentado por [salesforce.com](https://www.salesforce.com/).Consulte seu contrato com a [salesforce.com](https://www.salesforce.com/) para obter os termos aplicáveis.

### Integrar modelos do Einstein Discovery no Tableau

Com o Tableau conectado à extensão de análise Einstein Discovery, você pode inserir previsões diretamente em campos calculados e nas Extensões de Tabela do Tableau.No Salesforce, use o Gerenciamento do modelo para gerar automaticamente um script de cálculo de tabela tableau e, em seguida, cole esse script em um campo calculado para uso em uma pasta de trabalho do Tableau.O script de cálculo de tabela acessa modelos preditivos implantados no Salesforce chamando a ID de previsão e passando os dados necessários para o modelo.

**Observação**: opcionalmente, você pode incluir parâmetros adicionais no script que foi gerado pelo Gerenciador de Modelo para uso com cálculos de tabela ou Extensões de tabela do Tableau.Para obter mais informações, consulte [Adicione parâmetros opcionais ao script gerado pelo Gerenciador de modelo](#OptionalParams).

#### Inserir uma previsão em um cálculo

1. Abra sua conta do Einstein Discovery Salesforce e navegue até o Gerenciador de modelos.Selecione um modelo para integrar ao Tableau.Na guia Modelo, selecione Editar configurações \> Criar cálculo de tabela do Tableau.
    
    ![Configurações de previsão para um modelo chamado “Maximizar entrega no prazo” com um menu de contexto expandido para revelar a opção Criar cálculo de tabela do Tableau.](/tableau/current/pt-br/pro/desktop/pt-br/Img/EDpredictions_calcscript_modelmgr.png)
    
    O Gerenciador de modelo gera um script contendo a ID da definição de previsão que deseja usar, os campos (variáveis) usados no modelo e os campos de origem correspondentes no Tableau.
    
    ![Uma janela de cálculo de tabela do Tableau com um trecho de código.](/tableau/current/pt-br/pro/desktop/pt-br/Img/EDpredictions_calcscript.png)
2. Clique em Copiar para área de transferência.
3. Em uma pasta de trabalho do Tableau, selecione Análise \> Criar campo calculadoe, em seguida, cole o script gerado no Editor de Cálculo.
    
    Substitua os nomes de campos dentro de cada função ATTR ou SUM pelo nome do campo correspondente nos dados do Tableau e salve o campo calculado.
    
    ![Um trecho de código mostrando um script que define um modelo de previsão para entrega no prazo.](/tableau/current/pt-br/pro/desktop/pt-br/Img/EDpredictions_calcfieldscript.png)
    
    O cálculo pode ser usado como qualquer outro cálculo do Tableau.Para obter mais informações, consulte [Funções SCRIPT para expressões](#SCRIPT) abaixo.
    
    Quando o script é executado, ele envia uma solicitação de previsão (com os dados de entrada) para a definição de previsão no Salesforce.O Einstein Discovery retorna os resultados ao Tableau, onde ele aparece em sua planilha ou painel.

#### Inserir uma previsão em uma extensão de tabela do Tableau

O script gerado pelo Gerenciador de modelo também pode ser usado para criar uma extensão de tabela do Tableau.Para usar um script gerado pelo Gerenciador de modelo para uma extensão de tabela, remova a parte SCRIPT\_REAL do script e inclua apenas o corpo da solicitação contido nas chaves.

#### Adicione parâmetros opcionais ao script gerado pelo Gerenciador de modelo

Opcionalmente, você pode incluir parâmetros adicionais no script que foi gerado pelo Gerenciador de modelo.Esses parâmetros são totalmente opcionais; o script funcionará com ou sem eles.Esses parâmetros opcionais podem ser usados com um campo calculado ou com uma extensão de tabela.

<table style="width: 100%; margin-left: 0; margin-right: auto;"><colgroup><col style="width: 20%"><col style="width: 30%"><col style="width: 50%"></colgroup><thead><tr><th>Parâmetros opcionais</th><th><p>Sintaxe</p></th><th>Descrição</th></tr></thead><tbody><tr><td>maxMiddleValues</td><td><code>"maxMiddleValues": integer</code></td><td><p>Especifica o número de principais preditores a serem retornados na resposta.</p><p>Defina como um número inteiro.</p><p>Só pode ser usado com modelos de regressão e classificação binária.</p></td></tr><tr><td>maxPrescriptions</td><td><code>"maxPrescriptions": integer</code></td><td><p>Especifica o número máximo de melhorias a serem retornadas na resposta.</p><p>Defina como um número inteiro.</p><p>Só pode ser usado com modelos de regressão e classificação binária.</p></td></tr><tr><td>showMultiClassProbabilities</td><td><code>"showMultiClassProbabilities": boolean</code></td><td><p>Escolha se deseja mostrar as probabilidades para um modelo de classificação multiclasse.</p><p>Defina como verdadeiro ou falso.</p><p>Só pode ser usado com modelos de classificação multiclasse.</p></td></tr></tbody></table>

O script de exemplo a seguir mostra como você pode usar esses parâmetros opcionais em um script para um campo calculado.

SCRIPT\_REAL(  
'{ "modelOrPredictionDefinitionId": "1ORB0000000HC3KOAW",  
"columns": \["Postal\_Code", "City", "Ship\_Mode", "Row\_ID", "Profit", "Category", "Sub\_Category", "Order\_Date", 
     "Quantity", "Ship\_Date", "Region", "Sales", "State", "Segment"\],  
"maxMiddleValues": 3,  
"maxPrescriptions": 5,  
"showMultiClassProbabilities": false }',  
SUM(\[Postal Code\]), ATTR(\[City\]), ATTR(\[Ship Mode\]), SUM(\[Row ID\]), SUM(\[Profit\]), ATTR(\[Category\]), ATTR(\[Sub-Category\]), 
     ATTR(\[Order Date\]), SUM(\[Quantity\]), ATTR(\[Ship Date\]), ATTR(\[Region\]), SUM(\[Sales\]), ATTR(\[State\]), ATTR(\[Segment\])  
)

![Exemplo da função SCRIPT\_REAL com script para o modelo de previsão do Einstein Discovery adicionado a um cálculo do Tableau como uma extensão analítica, mostrando o uso de parâmetros opcionais](/tableau/current/pt-br/pro/desktop/pt-br/Img/EDpredictions_optionalparams.png)

O próximo exemplo mostra o uso desse script com uma extensão de tabela.Para uma extensão de tabela, inclua apenas o script entre chaves.Não inclua a função SCRIPT\_REAL e os atributos fora das chaves.

{  
"modelOrPredictionDefinitionId": "1ORB0000000HC3KOAW",  
"columns": \["Postal\_Code", "City", "Ship\_Mode", "Row\_ID", "Profit", "Category", "Sub\_Category", "Order\_Date", 
     "Quantity", "Ship\_Date", "Region", "Sales", "State", "Segment"\],  
"maxMiddleValues": 3,  
"maxPrescriptions": 5,  
"showMultiClassProbabilities": false  
}

![Exemplo de script para o modelo de previsão do Einstein Discovery adicionado a uma extensão de tabela do Tableau mostrando o uso de parâmetros opcionais](/tableau/current/pt-br/pro/desktop/pt-br/Img/EDpredictions_optionalparams_tte_sm.png)

## Rserve

R é uma linguagem de programação de software com código-fonte aberto e um ambiente de software para computação estatística e gráficos.

**Importante:** a partir da versão 2026.3.0, as novas conexões Rserve usam HTTP por padrão em vez de TCP.Ainda é possível configurar conexões Rserve via TCP e, embora atualmente não haja uma data de descontinuação para conexões TCP, elas _serão_ descontinuadas com o tempo.

Após a descontinuação, todas as conexões com o Rserve exigirão HTTP.Recomendamos migrar suas conexões Rserve TCP existentes para HTTP antes da descontinuação.Se fizer isso agora, não precisará fazer alterações adicionais quando o Rserve TCP estiver totalmente descontinuado.Para obter detalhes sobre como alternar uma conexão Rserve existente de TCP para HTTP, consulte Migrar conexões Rserve de TCP para HTTP na documentação do [Tableau Cloud](https://help.tableau.com/current/online/pt-br/rserve_tcp_to_http.htm) ou do Tableau Server ([Windows](https://help.tableau.com/current/server/pt-br/rserve_tcp_to_http.htm) | [Linux](https://help.tableau.com/current/server-linux/pt-br/rserve_tcp_to_http.htm)).

### Implementação de conexões Rserve

O Tableau Desktop pode se conectar ao R por meio do tráfego criptografado por SSL ou do texto sem formatação.Para orientações sobre qual tipo usar, consulte o administrador de sistema.

### Cadeia de certificados intermediários para a extensão de análise do Rserve

**Observação:** os usuários não precisam usar o Tableau Server para conectar o Tableau Desktop ao Rserve.

Você deve instalar uma sequência de certificados completa nos computadores Tableau Desktop (Windows e Mac) que estão se conectando a uma conexão externa do Rserve por meio do Tableau Server. Esse requisito se deve à forma como Rserve gerencia o handshake em conexões seguras.

Importar um certificado raiz no Tableau Desktop não é suficiente; toda a cadeia de certificados deve ser importada para o computador cliente.

## MATLAB

O MATLAB é uma linguagem de alto nível que conecta-se pela API de extensão de análise e permite a realização de tarefas computacionalmente intensivas mais rapidamente do que em linguagens de programação tradicionais, como C, C++ e Fortran.É possível usar o MATLAB em uma ampla gama de aplicações, incluindo processamento de sinais e de imagem, comunicações, projeto de controle, testes e medições, modelagem e análise financeira e biologia computacional.Para obter mais informações sobre como configurar seu servidor MATLAB para funcionar com o Tableau, entre em contato com o [Suporte do MATLAB](mailto:EISupport_Tableau@mathworks.com).

Para ler mais sobre as possibilidades do MATLAB no Tableau, consulte [Como fazer com que modelos e algoritmos do MATLAB funcionem no Tableau](https://www.tableau.com/pt-br/about/blog/2017/8/put-your-matlab-models-and-algorithms-work-tableau-74016).

## Compartilhar uma pasta de trabalho que exige uma conexão com extensão de análise

Talvez seja necessário enviar uma pasta de trabalho que contenha o recurso de extensão de análise para outros usuários (que podem estar usando diferentes cópias do Tableau Desktop em outros computadores).Ou então, os usuários podem baixar uma pasta de trabalho do Tableau Server que contenha o recurso de extensão de análise.Se você compartilhar sua pasta de trabalho com outro usuário, ele deverá configurar as conexões com extensão de análise nos computadores dele.

## Publicar uma pasta de trabalho que exige uma conexão com extensão de análise

- Para o Tableau Server, consulte "Configurar conexão com extensão de análise"[(Windows](https://help.tableau.com/current/server/pt-br/config_r_tabpy.htm) | [Linux](https://help.tableau.com/current/server-linux/pt-br/config_r_tabpy.htm)).

Após a publicação com sucesso, você deve selecionar qual das extensões de análise configuradas será associada à pasta de trabalho.

![Uma mensagem de aviso que aparece quando nenhum conector foi escolhido para a pasta de trabalho.](/tableau/current/pt-br/pro/desktop/pt-br/Img/R_extentions_IMG_2_500x430.png)

## Outros artigos nesta seção