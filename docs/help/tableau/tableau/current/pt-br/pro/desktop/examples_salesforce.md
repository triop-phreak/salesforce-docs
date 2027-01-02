---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5bb2a52d606d7487a9b0dbee666c1839664908fdb590c776bd8593e3a1f7df79
title: Salesforce CRM
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_salesforce.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f4a70d65e72d86765e24ed70fb2d3af0eae932352d730bec4c7a2742a111fd26
description: Connect Tableau to Salesforce.com CRM data using OAuth and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Salesforce CRM

Este artigo descreve como conectar o Tableau aos dados do Salesforce.com e como configurar a fonte de dados.

**Observações**:  
\- Com Tableau Desktop, o OAuth é usado para todos os logins.Fazer login com nome de usuário e senha não é uma opção disponível.  
\- O Tableau Prep Builder aceita a conexão com dados do Salesforce.com.No entanto, nem todas as opções de conector descritas neste artigo são compatíveis.Para obter informações sobre o que é compatível com o Tableau Prep Builder, consulte [Conectar-se aos dados do Salesforce](https://help.tableau.com/current/prep/pt-br/prep_connect.htm#salesforce_data) na ajuda do Tableau Prep Builder.  
\- Tableau Desktop, Tableau Server e Tableau Cloud estão limitados a extrações ao usar o conector Salesforce CRM.  

## Antes de se conectar

Antes de começar, colete estas informações de conexão:

- Credenciais para fazer login no domínio do Salesforce (Salesforce.com ou um domínio personalizado) usando OAuth

## Recomendação

### Configurar um cliente OAuth personalizado para usar as políticas de TI da sua empresa

Você pode controlar totalmente sua configuração OAuth de acordo com suas próprias políticas de TI com um cliente OAuth personalizado.A opção de usar seu próprio cliente OAuth faz com que você não fique preso aos ciclos de lançamento do Tableau e à agenda de rotação do cliente OAuth do Tableau.Para obter informações sobre como configurar seu próprio cliente OAuth, consulte [Configurar OAuth personalizado para um site.](https://help.tableau.com/current/server/pt-br/config_oauth_sfdc.htm#configure-custom-oauth-for-a-site)

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e abaixo Conectar \> Para um servidor, clique em Mais... e selecione Salesforce.Em seguida, execute estes procedimentos:
    
    1. Verifique se a URL da instância está correto.O padrão é login.salesforce.com.
    2. Clique em Fazer logon.Você será redirecionado automaticamente para a URL especificado acima.
    3. Digite suas credenciais de logon do Salesforce.com.
    4. Selecione Fazer logon.
    5. Na caixa de diálogo Permitir acesso, clique em Permitir.
        
        Se a conexão for malsucedida, verifique se as informações de autenticação estão corretas.Se a conexão continuar falhando, seu computador está com dificuldade para localizar o servidor ou talvez você não tenha permissão para acessar os dados.Entre em contato com o administrador de rede ou do Salesforce.
2. Na página da fonte de dados, faça o seguinte:
    
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
    2. Selecione uma conexão padrão ou crie sua própria conexão personalizada.
        
        Em Conexão padrão, você pode selecionar em uma lista de consultas predefinidas, que representam objetos usados com frequência, e arrastá-la para a telaOu, em Tabela, você pode selecionar uma única tabela, que inclui qualquer objeto personalizado criado pela sua empresa, e arrastá-la para a tela.
    3. Selecione a guia de planilha para iniciar a sua análise.

### Conectando-se a um Sandbox ou Domínio personalizado

Você também pode optar por se conectar a um domínio diferente, como um sandbox para testar novos recursos ou uma instalação personalizada não hospedada no domínio principal do Salesforce.

1. Clique em Entrar conforme instruído acima, vá para a página login.salesforce.com.
2. Clique em Usar domínio personalizado.
3. Insira seu novo sandbox ou domínio personalizado, no formato `[domain]--[sandbox name].sandbox`.Por exemplo: `mycustomdomain4--qa.sandbox`.

### Trabalhar com um subconjunto de colunas

Começando com as versões Tableau Desktop 2020.1, você pode trabalhar com um subconjunto de colunas.

Se quiser selecionar um subconjunto de colunas para trabalhar, clique duas vezes em Novo SQL personalizado e use esta sintaxe:

`SELECT <_column1_, _column2_, […]_columnN_> FROM <_table_>`

Por exemplo, para trabalhar com três colunas da tabela Org (Representante de contas, Departamento e Código de custos) você pode digitar:

`SELECT AccountRep, Department, CostCode from Org`

Para obter mais informações, consulte [Conectar a uma consulta de SQL personalizado](https://help.tableau.com/current/pro/desktop/pt-br/customsql.htm).

### Atualize os dados do Salesforce

Depois de clicar na guia de planilha, o Tableau importa os dados criando uma extração.

**Observação:** A extração inicial pode demorar algum tempo dependendo da quantidade de dados incluída.

Após a extração inicial, você pode fazer uma atualização completa ou incremental da extração.As atualizações incrementais dos dados do Salesforce incluem qualquer objeto do Salesforce adicionar ou alterado desde a última atualização incremental.Os resultados retornados são limitados aos últimos 30 dias.

Para atualizar, selecione Dados\> \[nome da fonte de dados\] > Extração\> Atualização (incremental) | Atualização (completa).

**Observação:** a opção de atualização incremental não oferece suporte a SQL personalizado.

## Usar aceleradores

Você pode usar um Acelerador para a criação rápida de painéis informativos feitos especificamente para as principais métricas de negócios no Tableau Desktop e no Tableau Cloud. Para obter mais informações, consulte [Use aceleradores para visualizar dados rapidamente](https://help.tableau.com/current/pro/desktop/pt-br/accelerators.htm)

## Uso de uniões no Salesforce

Ao configurar uma fonte de dados na página da fonte de dados, arrastando uma tabela para a tela, é aplicado um filtro à lista de tabelas na qual você pode fazer sua seleção de união.Você pode criar uniões em qualquer campo de cadeia de caracteres e em campos que são referências forçadas entre tabelas.(Somente uniões esquerdas e internas são suportadas.)Também é possível adicionar uniões mais tarde.Para obter mais informações, consulte [Unir colunas de dados](https://help.tableau.com/current/pro/desktop/pt-br/joining_tables.htm).

Observe que as conexões do Salesforce não oferecem suporte a junções não equivalentes e devem usar o operador de igualdade (=).

### Limitações das uniões cruzadas de bancos de dados com o Salesforce

O Salesforce também suporta a combinação de tabelas de diferentes bancos de dados usando uniões cruzadas de bancos de dados.Para obter mais informações, consulte a seção "Combinar tabelas de banco de dados diferentes" em [Unir colunas de dados](https://help.tableau.com/current/pro/desktop/pt-br/joining_tables.htm).

Quando uma conexão do Salesforce é incluída em uma fonte de dados com várias conexões, os seguintes recursos não terão suporte:

- Conexões em tempo real
- Filtros de extração
- Atualizações graduais da extração
- Exibição de dados na grade de dados

## Solucionar problemas de conexão do Salesforce

O Tableau usa as várias APIs do force.com para conectar a dados do Salesforce.com, Force.com e Database.com.Esses serviços têm algumas restrições quanto ao tipo de dados e à quantidade de dados que você pode acessar em determinado momento.Se você estiver com problemas de conexão, a lista a seguir de restrições comuns pode ajudá-lo a encontrar a solução.

### Configuração de conta e do perfil de usuário da empresa

Para que o Tableau conecte-se a dados do Salesforce, todas as opções a seguir devem ser habilitadas para a conta e o perfil de usuário de sua empresa:

- OAuth para fazer logon
- REST API para obter metadados
- API BULK para baixar objetos
- API REST para baixar objetos que não são aceitos pela API BULK
- APIs SOAP de replicação para recuperar alterações nos dados

Para otimizar o desempenho e garantir que as APIs estejam disponíveis para todos os clientes, o Salesforce.com equilibra a carga limitando o número de solicitações de API simultâneas, bem como o número total de solicitações de API em geral.Se esses limites forem atingidos durante a conexão usando o Tableau, ocorrerá um erro.Consulte a documentação para desenvolvedores do para saber mais sobre esses limites.

Observação: Algumas edições do Salesforce podem não permitir qualquer acesso de API.Entre em contato com o administrador do Salesforce para verificar se sua conta tem acesso à lista de APIs acima.

### Erros durante a extração

Ao se conectar ao Salesforce usando o Tableau, os dados são extraídos automaticamente para um arquivo de Extração de Dados do Tableau.Em alguns casos, certos campos não podem ser extraídos devido à limitação de caracteres.Especificamente, campos de texto com mais de 4096 caracteres e campos calculados não serão incluídos na extração.Se você tiver campos calculados em seus dados, será necessário recriá-los no Tableau depois de criar a extração.

Além disso, a API do Force.com restringe as consultas a 10.000 caracteres no total.

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.

- [5 maneiras de maximizar os dados do Salesforce](https://www.tableau.com/pt-br/learn/whitepapers/5-ways-maximize-your-salesforce-data) - leia o whitepaper do Tableau (é necessário fazer o registro ou logon).