---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad293e37dba9e12d0e52aae442ae13b6c4740d3a058bf735e720df3dae0f9367
title: Microsoft Analysis Services
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_msas.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_msas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5d03864fdc509c8af85137fcd052f15e77540864e7d4c84f597020ca00063c0b
description: Connect Tableau to a Microsoft Analysis Services database and set up the data source.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Microsoft Analysis Services

Este tópico descreve como conectar o Tableau a um banco de dados do Microsoft Analysis Services e configurar a fonte de dados.

## Antes de começar

Antes de começar, colete estas informações de conexão:

- Para um arquivo de cubo remoto: nome do servidor ou URL se estiver se conectando ao servidor usando HTTP
- Para um arquivo de cubo local: nome do arquivo
- Método de autenticação: autenticação do Windows ou nome de usuário e senha

Use este conector com o Tableau Desktop em um computador com Windows.

### Driver necessário

Este conector exige um driver para se comunicar com o banco de dados. Se o driver não estiver instalado no computador, o Tableau exibirá uma mensagem na caixa de diálogo de conexão com um link para a página [Download do driver](https://www.tableau.com/pt-br/support/drivers), na qual é possível encontrar links para o driver e instruções de instalação.

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e, em Conectar, selecione Microsoft SQL Server Analysis Services. Para obter uma lista completa de conexões de dados, selecione Mais em A um servidor. Em seguida, execute estes procedimentos:
    
    1. Selecione se você deve se conectar a um arquivo de cubo remoto em um servidor ou em um arquivo de cubo local.
        
        Para se conectar a um arquivo de cubo remoto, selecione Servidor e insira o nome do servidor na caixa de texto. Se você estiver se conectando ao servidor por HTTP, poderá digitar a URL como o nome do servidor.
        
        Para se conectar a um arquivo de cubo local, selecione Arquivo de cubo local e Procurar para navegar até o arquivo de cubo no seu computador.
    2. Selecione como você deseja se conectar ao servidor. Especifique o que deve ser usado: a autenticação do Windows ou um nome de usuário e senha específicos. Se o cubo estiver protegido por senha, e não estiver em um ambiente do Kerberos, digite o nome de usuário e senha.
        
        Especifique o que deve ser usado: a autenticação do Windows ou um nome de usuário e senha específicos.
    3. Selecione Fazer logon.
        
        Se o Tableau não conseguir fazer a conexão, verifique se as suas credenciais estão corretas. Se ainda assim não conseguir se conectar, seu computador está enfrentando problemas para localizar o servidor. Entre em contato com o administrador de rede ou de banco de dados para obter assistência.
2. Na página da fonte de dados, faça o seguinte:
    
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
    2. Selecione um banco de dados.
    3. Selecione um cubo no banco de dados.
    4. Selecione a guia de planilha para iniciar a sua análise.

## Medidas e dimensões incompatíveis

Ao criar exibições no Tableau usando um cubo do Microsoft Analysis Services, alguns campos serão destacados em cinza ou um símbolo de aviso surgirá em um campo na exibição com a mensagem: "Esta medida é incompatível com uma ou mais dimensões nesta exibição". Isso ocorre porque é possível ter medidas e dimensões que não fazem muito sentido quando colocadas juntas na exibição. Por exemplo, você pode ter uma medida para Cota de vendas. Não fará sentido colocar essa medida em uma dimensão que contenha produtos se os produtos não tiverem cotas de vendas.

![Um ícone de aviso aparece ao lado do campo no painel Linhas.](/tableau/current/pt-br/pro/desktop/pt-br/Img/msas1.png)

O Tableau ajuda a calcular as dimensões e as medidas que podem ser usadas juntas de formas significativas destacando dimensões e medidas não relacionadas em cinza. Assim, no último exemplo, ao colocarmos Cota de vendas em uma divisória, as dimensões de produtos serão destacadas em cinza. As dimensões destacadas não são desabilitadas e ainda podem ser adicionadas à exibição. Quando você adiciona uma medida incompatível à exibição, a medida é marcada com um símbolo de cuidado. Para mais informações sobre como trabalhar com cubos, consulte [Fontes de dados de cubo](https://help.tableau.com/current/pro/desktop/pt-br/cubes.htm).

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.