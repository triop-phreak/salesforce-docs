---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7000ee72b7a8307bb5193bfe945de77f3495233aa1b654badaacf50f3bc82e31
title: Marketo
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_marketo.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_marketo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 87fa20d38f4825464d76246ca6de4c7ed2b65c0a6fbd47f8fd470e8303f5d580
description: Connect Tableau to Marketo and set up the data source.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Marketo

Este artigo descreve como conectar o Tableau ao Marketo e configurar a fonte de dados.

**Observação:** este conector substitui o conector Marketo obsoleto documentado abaixo em [Marketo (obsoleto)](#Marketo_deprecated).

## Antes de começar

Antes de começar, colete estas informações de conexão:

- URL de endpoint do REST
- ID do cliente
- Segredo do cliente

### Driver necessário

Este conector exige um driver para se comunicar com o banco de dados. Se o driver não estiver instalado no computador, o Tableau exibirá uma mensagem na caixa de diálogo de conexão com um link para a página [Download do driver](https://www.tableau.com/pt-br/support/drivers), na qual é possível encontrar links para o driver e instruções de instalação.

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e, em Conectar, selecione Marketo. Para obter uma lista completa de conexões de dados, selecione Mais, em Para um servidor. Em seguida, execute estes procedimentos:
    1. Insira a URL de endpoint do REST.
    2. Insira a ID do cliente OAuth e o segredo.
    3. Escolha se deseja usar a API de extração em massa.
    4. Selecione Fazer logon.
        
        **Observação**: se o Tableau não conseguir fazer a conexão, verifique se as suas credenciais estão corretas. Se você ainda não conseguir se conectar, entre em contato com seu banco de dados ou administrador de rede.
2. Na página da fonte de dados, conclua o seguinte etapa:
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
    2. Na lista suspensa Banco de dados, selecione um banco de dados.
    3. Em Tabela, selecione uma tabela ou use o campo de pesquisa para procurar uma tabela pelo nome.
    4. Arraste a tabela para a tela e selecione a guia da planilha para iniciar a análise.

Marketo (obsoleto)

> [!WARNING]
> 
> **Aviso:** o conector do Marketo será descontinuado em 1º de julho de 2026 . O conector tornou-se obsoleto desde a versão 2023.1. Você pode usar o conector até que ele seja descontinuado. Depois que o conector for descontinuado, ele será removido da interface de usuário do Tableau e todas as fontes de dados que usam o conector não funcionarão mais conforme o esperado.

**Importante:** este tópico descreve um conector obsoleto que será descontinuado em uma próxima versão. Depois que esse conector obsoleto for descontinuado, esta documentação será removida.

## Antes de começar

Antes de começar, colete estas informações de conexão:

- Endpoint de serviço personalizado
- ID do cliente
- Segredo do cliente

Para obter detalhes sobre como criar as informações de serviço personalizadas que necessita para o Marketo se conectar, consulte o tópico [Serviço personalizado](http://developers.marketo.com/documentation/rest/custom-service/) no site do Marketo.

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e, em Conectar, selecione Marketo. Para obter uma lista completa de conexões de dados, selecione Mais, em Para um servidor. Em seguida, execute estes procedimentos:
    1. Insira o Endpoint de serviço personalizado, a ID do cliente e o segredo do cliente.
    2. Selecione Fazer logon.
    3. Selecione Tipo de filtro: Intervalo de datas relativas ou Intervalo de datas fixas e, em seguida, selecione ou especifique o intervalo.
    4. Selecione Conectar para autorizar o Marketo a compartilhar com segurança os seus dados com o Tableau Desktop.  
        
        Se o Tableau não conseguir fazer a conexão, verifique se as suas credenciais estão corretas. Se ainda assim não conseguir se conectar, seu computador está enfrentando problemas para localizar o servidor. Entre em contato com o administrador de rede ou do Marketo.
2. Na página da fonte de dados, faça o seguinte:
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
    2. Em Tabela, selecione uma tabela e arraste-a até a parte superior da tela.
    3. Selecione a guia de planilha para iniciar a sua análise.  
        
        Depois de selecionar a guia de planilha, o Tableau importa os dados criando uma extração. Observe que o Tableau Desktop suporta apenas extrações do Marketo. Você pode atualizar os dados atualizando a extração. Para obter mais informações, consulte [Extrair seus dados](https://help.tableau.com/current/pro/desktop/pt-br/extracting_data.htm).
        
        A criação das extrações pode demorar algum tempo, dependendo da quantidade de dados incluída.

### API em massa recupera dados para algumas tabelas

O Tableau usa a API em massa para recuperar dados para **Todas as atividades**, **Clientes em potencial** e **Clientes em potencial por Lista - <nome da lista>**, reduzindo assim o número de chamadas de API. Para obter mais informações, consulte a documentação de [extração em massa](https://developers.marketo.com/rest-api/bulk-extract/) no site da Marketo.

Você pode usar as tabelas de uso Diário e Semanal da API para monitorar o uso da API.

## Usar aceleradores

Você pode usar um Acelerador para a criação rápida de painéis informativos feitos especificamente para as principais métricas de negócios no Tableau Desktop e no Tableau Cloud. Para obter mais informações, consulte [Use aceleradores para visualizar dados rapidamente](https://help.tableau.com/current/pro/desktop/pt-br/accelerators.htm)

## As seleções do intervalo de datas podem afetar o desempenho

É tentador coletar a maior quantidade de dados possível durante uma análise, no entanto, a recuperação de registros do Marketo pode ser demorada. O Tableau não sabe quantos dados há em um intervalo de datas específico, até que recupere os dados. Por esse motivo, é necessário primeiro restringir o intervalo de datas e, depois, expandi-lo após avaliar o desempenho.

Para fornecer uma ideia geral de quanto tempo pode levar a recuperação de dados do Marketo, os testes foram conduzidos usando uma conexão de alta velocidade. Esta tabela mostra quanto tempo demorou a recuperação de um determinado número de registros em um ambiente de teste.

<table cellspacing="0" class="TableStyle-Basic-Border" style="width: 100%;border-left-style: solid;border-left-width: 1px;border-right-style: solid;border-right-width: 1px;border-top-style: solid;border-top-width: 1px;border-bottom-style: solid;border-bottom-width: 1px;border-collapse: separate;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Número de registros</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tempo para a recuperação</p></th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>1.000</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>4,5 segundos</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>10.000</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>45 segundos</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>100.000</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>8 minutos</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>1.000.000</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>75 minutos</p></td></tr></tbody></table>

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.