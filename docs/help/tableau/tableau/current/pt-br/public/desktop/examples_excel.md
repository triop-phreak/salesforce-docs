---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd634c59d2ba857bca17c2c5414104a8345951afb839edb0b9fad646c5c0e3b1
title: Excel
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/examples_excel.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/examples_excel.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 331236b2932597343221977460013251a9a35552d8107a2d8839700aa374bba6
description: Connect Tableau to Microsoft Excel file data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Pular para o conteúdo principal](#main-content)

# Excel

Este artigo descreve como conectar o Tableau aos dados do Microsoft Excel e como configurar a fonte de dados. O conector do Excel é para arquivos .xls e .xlsx.

Para se conectar a um arquivo .csv, use o conector de arquivos de texto.

## Fazer a conexão e configurar a fonte de dados

1. Após abrir o Tableau, em Conectar, clique em Microsoft Excel.
2. Selecione a pasta de trabalho do Excel à qual você deseja conectar e clique em Abrir.
3. Na página Fonte de dados, faça o seguinte:
    
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
    2. Se o seu arquivo do Excel tiver uma tabela, clique na guia de planilha para começar a análise.
        
        Use SQL personalizado para se conectar a uma consulta específica em vez de à fonte de dados inteira. Para obter mais informações, consulte [Conectar a uma consulta de SQL personalizado](https://help.tableau.com/current/public/desktop/pt-br/customsql.htm).
        
        Você também pode se conectar a um intervalo nomeado ou a uma tabela do Excel (também conhecida como uma lista do Excel) da mesma forma que se conecta a uma planilha. O intervalo nomeado e a tabela do Excel funciona como uma tabela no Tableau. Quando você conecta um intervalo nomeado ou a uma tabela do Excel no Tableau, aparece um ícone na página Fonte de Dados.
        
        ![Uma lista de planilhas: Pedidos, Devoluções, Usuários e Destaques.](/tableau/current/pt-br/public/desktop/pt-br/Img/named_range.png)
    
    Você pode se conectar a várias pastas de trabalho do Excel ao mesmo tempo, desde que cada conexão na fonte de dados tenha um nome exclusivo.
    
    **Observação:** o Tableau não suporta tabelas dinâmicas no Excel.

### Exemplo de fonte de dados do Microsoft Excel

Os seguintes é um exemplo de fonte de dados do Microsoft Excel.

![Exemplo de fonte de dados do Microsoft Excel.](/tableau/current/pt-br/public/desktop/pt-br/Img/example_excel1_public.png)

## Obter mais dados

Obtenha mais dados para a sua fonte de dados ao adicionar mais tabelas ou conectar mais dados em um banco de dados diferente.

- **Adicionar mais dados do arquivo atual**: no painel esquerdo, arraste tabelas adicionais para a tela.
- **Adicione mais dados de diferentes bancos de dados:** No painel esquerdo, clique em Adicionar perto de Conexões. Isso permite que você configure uma conexão com outro banco de dados ou arquivo.

O método padrão para combinar várias tabelas no Tableau é usar relacionamentos. Para obter mais informações, consulte [Usar relações para análise de dados de várias tabelas](https://help.tableau.com/current/public/desktop/pt-br/datasource_multitable_normalized.htm). Você também pode unir colunas ou linhas de tabelas. Para obter mais informações, consulte [Planejar a fonte de dados](https://help.tableau.com/current/public/desktop/pt-br/datasource_plan.htm#Methods).

## Configurar opções da tabela Excel

As opções de tabela do Excel são parte do escopo da conexão. Para alterar as opções da tabela, na tela, clique na seta suspensa da tabela e, em seguida, especifique se os dados incluem nomes de campo na primeira linha. Neste caso, esses nomes se tornarão os nomes dos campos no Tableau. Se os nomes de campo não estiverem incluídos, o Tableau os gerará automaticamente. É possível renomear os campos mais tarde.

## Usar o Interpretador de dados para limpar seus dados

Se o Tableau detectar que pode ajudar a otimizar sua fonte de dados para análise, você receberá um aviso para usar o Interpretador de dados. O Interpretador de dados pode detectar subtabelas que você pode usar e remover a formatação exclusiva que possa causar problemas posteriormente na sua análise. Para obter mais informações, consulte [Limpar dados do Excel, CSV, PDF e do Planilhas Google com o Interpretador de dados](https://help.tableau.com/current/public/desktop/pt-br/data_interpreter.htm).

## Sobre arquivos .ttde e .hhyper

Você observará arquivos .ttde ou .hhyper ao navegar pelo diretório do computador. Ao criar uma fonte de dados do Tableau que se conecta aos seus dados, o Tableau cria um arquivo .ttde ou.hhyper. Esse arquivo, também conhecido como uma extração sombra, é usado para ajudar a melhorar a velocidade dos carregamentos de fontes de dados no Tableau Desktop. Embora uma extração clandestina contenha dados subjacentes e outras informações semelhantes à extração do Tableau padrão, ela é salva em um formato diferente e não pode ser usada para recuperar seus dados.

**Observação**: os arquivos .tde não são mais compatíveis com versões do Tableau posteriores a 2024.2. Todas as extrações estão agora no formato .hyper.

## Alterações na maneira como os valores são calculados

Você pode ver diferenças entre os dados e as marcas na sua visualização, como na diferenciação entre maiúsculas e minúsculas. Para fins de classificação e comparação, os valores não diferenciam maiúsculas de minúsculas. Contudo, os valores diferenciam maiúsculas de minúsculas para fins de armazenamento. Isso se torna evidente quando os valores são exibidos na página Fonte de dados.

Por exemplo, suponha ter uma coluna nos dados que contenha os valores “Casa”, “CASA” e “caSa”.

Se precisar manter a diferenciação de maiúsculas e minúsculas nos dados ao executar uma união, habilite a opção Manter a diferenciação de maiúsculas e minúsculas (Excel) no menu Dados da guia Fonte de dados.

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/public/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/public/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.

## Outros artigos nesta seção