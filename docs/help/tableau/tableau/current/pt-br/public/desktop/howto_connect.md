---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d0599bdb3b0a6aa2567d2c19d876fd5a6cb59cce880df3026165c11d0823c4b6
title: Editar fontes de dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/howto_connect.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/howto_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c15837bbc5d6420b581b3d5f5a8992b6f7968462f5f50576b7cdc665a1b7d7f9
description: Edit data sources, including joining tables, creating calculations, and renaming fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Editar fontes de dados

Para aprimorar a funcionalidade da sua pasta de trabalho, modifique a fonte de dados da qual ela depende.Ao editar sua fonte de dados, você pode realizar diversas tarefas, como adicionar tabelas por meio de uma operação de união de colunas.Para uma compreensão detalhada das tarefas comuns de edição, consulte estes recursos:

- **Adicionar tabelas aos seus dados**: aprenda como [combinar várias tabelas](https://help.tableau.com/current/pro/desktop/pt-br/relate_tables.htm) em sua fonte de dados para obter insights abrangentes e fazer análises mais informadas.
- **Conectar-se a uma consulta SQL personalizada (Tableau Desktop)**: descubra como [Conectar a uma consulta de SQL personalizado](https://help.tableau.com/current/public/desktop/pt-br/customsql.htm) para usar o poder do SQL na extração e manipulação de dados de acordo com suas necessidades específicas.
- **Usar um procedimento armazenado (Tableau Desktop)**: obtenha informações ao [Usar um procedimento armazenado](https://help.tableau.com/current/public/desktop/pt-br/connect_basic_stored_procedures.htm), permitindo que você execute conjuntos predefinidos de ações ou cálculos em seus dados.

## Como editar a fonte de dados

1. Em qualquer planilha, no menu Dados, selecione uma fonte de dados.
2. Selecione Editar fontes de dados.
3. Na página da fonte de dados, faça as alterações na fonte de dados.A tabela de dados é atualizada com os dados da nova fonte de dados.

![Conexão com uma fonte de dados no Tableau.](/tableau/current/pt-br/public/desktop/pt-br/Img/howto_connect_img_1.01.png)

  

## Navegar na grade de dados

Na página Fonte de dados, você terá opções para analisar e visualizar seus dados.Uma dessas opções é a classificação, que permite organizar seus dados de maneira estruturada.Ao classificar colunas e linhas, você pode organizar e entender facilmente as informações disponíveis.

### Coluna Classificar

Classificar colunas é uma maneira simples e eficiente de organizar seus dados.Quer você prefira classificá-los com base em tabela ou fonte de dados, o processo é simples.Na grade, você pode classificar colunas acessando a lista suspensa Classificar campos e selecionando a opção de classificação desejada.

![Um menu suspenso exibindo as opções de ordem da fonte de dados.](/tableau/current/pt-br/public/desktop/pt-br/Img/grid_sort_columns.png)

**Observação:** um estado de classificação modificado pode ocorrer quando algumas tarefas fazem com que as novas colunas sejam adicionadas à grade.

### Classificar linhas

Para organizar as linhas em uma ordem específica, basta usar o botão classificar.Dê um único clique para classificar as linhas em ordem crescente.Para ordem decrescente, clique no botão classificar mais uma vez.Para remover a seleção, clique no botão classificar novamente.

![Uma lista suspensa de nomes de clientes, classificados em ordem alfabética crescente.](/tableau/current/pt-br/public/desktop/pt-br/Img/grid_sort_rows.png)

## Alterar ou redefinir nomes de campos

No Tableau, é essencial ter nomes de colunas (campo) claros e significativos para análise e visualização de dados eficazes.

### Renomear um campo

Para renomear um campo no Tableau:

1. Encontre o campo cujo nome você quer alterar.
2. Clique duas vezes no nome atual.
3. Insira um novo nome para o campo.
4. Pressione Enter ou clique fora do campo para salvar as alterações.

![Nome do cliente classificado em ordem crescente.](/tableau/current/pt-br/public/desktop/pt-br/Img/grid_rename_column.png)

### Redefinir nomes

Se você tiver feito alterações no nome de um campo e quiser voltar a usar o nome original, o Tableau oferece uma opção de redefinição.

1. Clique no menu suspenso do campo.
2. Selecione **Redefinir nome**.

O nome será redefinido para seu nome original conforme especificado nos dados subjacentes.

![Um menu suspenso com Redefinir nome selecionado.](/tableau/current/pt-br/public/desktop/pt-br/Img/grid_reset_name.png)

### Reverter alterações automáticas de nome

O comando Reverter redefinirá todos os nomes de campo que foram modificados automaticamente pelas melhorias de nomenclatura do Tableau.Para obter mais informações, consulte [Compreender melhorias na nomeação e detecção de tipos de campos](https://help.tableau.com/current/public/desktop/pt-br/data_clean_adm.htm).

### Crie cálculos.

Os cálculos permitem realizar manipulações complexas de dados e obter novos insights do conjunto de dados existente.O Tableau oferece três tipos principais de cálculos:

- Expressões básicas
- Expressões de nível de detalhe (LOD)
- Cálculos de tabela

Para obter ajuda sobre como escolher qual cálculo usar, consulte [Escolhendo o tipo de cálculo correto](https://help.tableau.com/current/public/desktop/pt-br/%3Chttps://help.tableau.com/current/pro/desktop/pt-br/calculations_calculatedfields_understand_ which.htm>).

Você pode criar cálculos, grupos ou categorias com base em campos existentes na fonte de dados.Para começar, clique na seta suspensa da coluna e selecione uma das opções.

**Observação:** se você criar um cálculo agregado, os valores exibidos na grade não serão importantes até que o cálculo seja usado no o contexto do nível de detalhe da exibição.

![Um menu suspenso exibe a opção selecionada para criar um campo calculado.](/tableau/current/pt-br/public/desktop/pt-br/Img/grid_calcs_groups_bins.png)

### Visualizar dados da extração

Ao usar o Conector de dados da Web, você pode visualizar os dados extraídos na grade.Isso inclui cálculos somente de extração, como MEDIAN.É importante observar que, no modo Extrair, a ordem das linhas na fonte de dados pode ser diferente da ordem das linhas no modo Em tempo real.

![Exibição mostrando cálculos de extração para vendas MEDIAN.](/tableau/current/pt-br/public/desktop/pt-br/Img/grid_extract.png)

### Copiar valores

Para copiar valores na grade, siga estas etapas.

1. Selecione os valores desejados.
2. Clique com o botão direito nos valores selecionados.
3. Selecione **Copiar** no menu.

## Examinar sua semântica

Use a grade de metadados do Tableau para analisar e modificar com eficiência a semântica da sua fonte de dados.A grade oferece uma maneira de avaliar as colunas dos seus dados e seus respectivos tipos de dados.Você pode realizar tarefas de gerenciamento de rotina, como renomear colunas, ocultar, alterar tipos de dados e modificar a função geográfica de uma coluna.

**Observação:** ao lidar com fontes de dados de cubo, as tarefas específicas de gerenciamento de semântica podem ser diferentes.

### Exibição de semântica padrão

Depois de configurar sua fonte de dados com êxito, as informações aparecerão na grade.Quando uma conexão com a uma fonte de dados cúbica (multidimensional) for estabelecida, os dados serão apresentados automaticamente.A exibição padrão pode ser diferente para tipos de fontes de dados alternativos, como extrações de dados do Salesforce ou do Tableau.

### Revisar a semântica

A grade de metadados exibe as colunas da sua fonte de dados como linhas, fornecendo informações essenciais sobre cada coluna.Isso inclui o tipo de dados da coluna, o nome de campo em Tableau e o nome de campo remoto.

### Gerenciar a semântica

Dependendo do tipo de dados que você está conectado, é possível executar tarefas, como ocultar várias colunas de uma vez ou renomeá-las rapidamente.

## Alterar o local da sua fonte de dados em uma pasta de trabalho

À medida que você trabalha com dados na sua pasta de trabalho, poderá chegar um momento em que você precise alterar o local da sua fonte de dados.Se o nome ou o local da fonte de dados foi alterado ou se você deseja aplicar sua análise a uma fonte de dados semelhante, esta seção orientará você no processo de redirecionamento de sua pasta de trabalho para o local correto sem perder nenhum trabalho.

### Alterar a localização de uma fonte de dados

1. Clique com o botão direito na fonte de dados que quer editar no painel de dados.
2. No menu, selecione **Editar conexão**.
3. Na caixa de diálogo Editar conexão, você tem duas opções:
    - Vá até o novo local da fonte de dados navegando no sistema de arquivos do seu computador.
    - Selecione uma nova fonte de dados clicando no botão **Navegar** e escolhendo um arquivo diferente.
4. Depois de selecionar o novo local ou fonte de dados, selecione **OK** para salvar as alterações.

![Uma janela do Tableau exibindo uma conexão com um arquivo do Microsoft Excel.](/tableau/current/pt-br/public/desktop/pt-br/Img/howto_connect_img_201.png)

## Substituir referências de campos

Ao substituir uma fonte de dados, todas as planilhas da pasta de trabalho que estavam usando a fonte de dados original são atualizadas para a nova fonte de dados.No entanto, se a nova fonte de dados não tiver os mesmos nomes de campos que a original, os campos inválidos serão marcados com um ponto de exclamação.Para resolver esse problema, substitua as referências desses campos.

Digamos que você tenha uma pasta de trabalho conectada a uma fonte de dados que inclua um campo chamado “Nome do cliente”.Você substitui a fonte de dados e um dos nomes de campo é “Nome”.Neste caso, o campo “Nome do cliente” ainda aparecerá no painel Dados, mas será marcado como inválido.

Para tornar o campo válido novamente, substitua suas referências.Isso significa que você pode mapear o campo inválido para um campo válido na nova fonte de dados.Aqui, mapeie “Nome do cliente” para “Nome”.

![Campos de fontes de dados.](/tableau/current/pt-br/public/desktop/pt-br/Img/howto_connect_img_501.png)

### Substituir referências de campos

1. Clique com o botão direito (ou clique com a tecla Control pressionada em um Mac) no campo inválido no painel de dados.
2. Selecione **Substituir referências.**
3. Na caixa de diálogo Substituir referências, escolha o campo da nova fonte de dados que corresponda ao campo inválido.

![Menu de contexto de campo com a opção para substituir referências.](/tableau/current/pt-br/public/desktop/pt-br/Img/howto_connect_img_502.png)

## Renomear a fonte de dados

Ao estabelecer uma conexão com uma fonte de dados no Tableau Desktop, será solicitado que você forneça um nome para ela.Esse nome é usado para identificar a fonte de dados no Tableau e pode ser útil quando você tem várias fontes de dados em uma única pasta de trabalho.Ele permite que você acompanhe os detalhes específicos de cada conexão.

### Renomear a fonte de dados

1. Vá para o menu Dados.
2. Selecione **Renomear.**

Ao nomear suas conexões adequadamente, você pode distinguir facilmente entre diferentes fontes de dados e gerenciá-las com eficiência.Você também pode revisar as propriedades de uma conexão selecionando a fonte de dados no menu Dados e **Propriedades**.

![Edite as opções de conexão no painel da fonte de dados.](/tableau/current/pt-br/public/desktop/pt-br/Img/howto_connect_img_401.png)

## Duplique a fonte de dados (Tableau Desktop)

Às vezes, você desejará fazer alterações em uma fonte de dados, como adicionar mais tabelas, ocultar e mostrar campos ou definir padrões de campo.Quando você faz essas alterações, isso afeta todas as planilhas que usam a fonte de dados.É possível duplicar a fonte de dados para fazer as alterações sem afetar as planilhas existentes.Para duplicar uma fonte de dados no Tableau Desktop, siga estas etapas:

1. Abrir sua pasta de trabalho no Tableau Desktop.
2. Vá para o menu Dados na parte superior da tela.
3. Selecione a fonte de dados que deseja duplicar.
4. No menu suspenso, escolha **Duplicar.**

**Observação:** depois de duplicar uma fonte de dados, o nome da duplicata terá "cópia" anexado a ela.Isso garante que você possa diferenciar entre a fonte original e a duplicada.

![Duplicar uma fonte de dados e arrastá-la para uma tela.](/tableau/current/pt-br/public/desktop/pt-br/Img/howto_connect_img_301.png)