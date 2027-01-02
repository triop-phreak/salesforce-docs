---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b6a03c2266d04b5b6e0b80eea9edf8d85275d9beb954151dc68c79bf307fdcc2
title: Unir linhas de dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/union.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/union.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db74650de4bb77f54ef4cce3952399ca4a7e71d462d3e79f51443c171aa68746
description: Union tables to append rows from one table to another in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Unir linhas de dados

Anexe valores (linhas) de uma tabela para a outra para unir seus dados e agrupar duas ou mais tabelas.Para unir seus dados na fonte de dados do Tableau, é preciso usar tabelas da mesma conexão.

## Conectores compatíveis

Se a sua fonte de dados oferece suporte para uniões, a opção Nova união é exibida no painel esquerdo da página da fonte de dados, após você conectar-se aos seus dados.Os conectores compatíveis podem variar entre Tableau DesktopTableau Server e Tableau Cloud.

![O painel Conexões com o ícone Nova união destacado.](/tableau/current/pt-br/public/desktop/pt-br/Img/union_new_union.png)

Para otimizar os resultados, as tabelas agrupadas com a mesma união devem ter a mesma estrutura. Ou seja, cada tabela deve ter o mesmo número de campos e os campos relacionados devem ter nomes e tipos de dados correspondentes.

Por exemplo, suponha que as informações de compras feitas por clientes a seguir estejam armazenadas em três tabelas, separadas por mês.Os nomes da tabela são "Maio2016", "Junho2016" e de "Julho2016".

<table><tbody><tr><td><p><b>May2016</b></p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Dia</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Cliente</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Compras</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Tipo</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">Lane</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">5</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #ffdab9;">Crédito</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">Chris</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">6</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #ffdab9;">Crédito</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #ffdab9;">28</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #ffdab9;">Juan</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #ffdab9;">1</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #ffdab9;">Crédito</td></tr></tbody></table></td><td><p><b>June2016</b></p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Dia</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Cliente</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Compras</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Tipo</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">Lisa</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">3</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b0e0e6;">Crédito</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">Isaac</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">4</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b0e0e6;">Dinheiro</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b0e0e6;">28</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b0e0e6;">Sam</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b0e0e6;">2</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #b0e0e6;">Crédito</td></tr></tbody></table></td><td><p><b>July2016</b></p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Dia</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Cliente</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Compras</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Tipo</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">Mario</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">2</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #dcdcdc;">Crédito</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">15</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">Wei</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">1</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #dcdcdc;">Dinheiro</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #dcdcdc;">21</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #dcdcdc;">Jim</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #dcdcdc;">7</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #dcdcdc;">Dinheiro</td></tr></tbody></table></td></tr></tbody></table>

Uma união dessas tabelas cria uma única tabela que contém todas as linhas de todas as tabelas.

**União de linhas**

| Dia | Cliente | Compras | Tipo |
| --- | --- | --- | --- |
| 4 | Lane | 5 | Crédito |
| 10 | Chris | 6 | Crédito |
| 28 | Juan | 1 | Crédito |
| 1 | Lisa | 3 | Crédito |
| 28 | Isaac | 4 | Dinheiro |
| 28 | Sam | 2 | Crédito |
| 2 | Mario | 2 | Crédito |
| 15 | Wei | 1 | Dinheiro |
| 21 | Jim | 7 | Dinheiro |

## Unir tabelas manualmente

Use este método para fazer a união manual de tabelas distintas.Este método permite arrastar tabelas individuais do painel esquerdo da página Fonte de dados para a caixa de diálogo Unir.

### Para unir tabelas manualmente

1. Na página fonte de dados, clique duas vezes em Nova união para configurar a união.
    
    ![Abaixo de uma lista de planilhas, o ícone Nova união (uma tabela com uma engrenagem) é destacado.](/tableau/current/pt-br/public/desktop/pt-br/Img/union_union_new.png)
2. Arraste uma tabela do painel esquerdo para a caixa de diálogo Unir.
    
    ![Um cursor arrastando uma tabela para o painel Conexão na caixa de diálogo União.](/tableau/current/pt-br/public/desktop/pt-br/Img/union_union_firsttable.png)
3. Selecione outra tabela do painel esquerdo e arraste-a para o espaço logo abaixo da primeira tabela.
    
    ![Um cursor arrasta uma segunda tabela para o painel Conexão na caixa de diálogo União.](/tableau/current/pt-br/public/desktop/pt-br/Img/union_union_multipletables.png)
    
    **Dica:** Para adicionar várias tabelas ao mesmo tempo, pressione **Shift** ou **Ctlr** (**Shift** ou **Command** em um Mac), selecione as tabelas que deseja unir no painel esquerdo e arraste-as para o espaço abaixo da primeira tabela.
4. Clique em Aplicar ou OK para efetuar a união.

## Unir tabelas usando a pesquisa curinga (Tableau Desktop)

Use este método para configurar um critério de pesquisa que automaticamente inclui as tabelas na sua união.Use o caractere curinga, que é um asterisco (\*), para corresponder a uma sequência ou um padrão de caracteres nos nomes de planilhas e pastas de trabalho do Excel e das Planilhas Google, nos nomes de arquivos de texto, nos nomes de arquivos JSON, nos nomes de arquivo .pdf e nos nomes de tabelas de banco de dados.

Ao trabalhar com os dados do Excel, de arquivos de texto, de arquivos JSON e de arquivo .pdf, também é possível usar esse método para unir os arquivos às pastas e as planilhas às pastas de trabalho.A pesquisa faz parte do escopo da conexão selecionada.A conexão e as tabelas disponíveis em uma conexão são mostradas no painel esquerdo da página Origem de dados.

### Para unir tabelas usando a pesquisa curinga

1. Na página fonte de dados, clique duas vezes em Nova união para configurar a união.
    
    ![Abaixo de uma lista de planilhas, o ícone Nova união (uma tabela com uma engrenagem) é destacado.](/tableau/current/pt-br/public/desktop/pt-br/Img/union_union_new.png)
2. Clique em Curinga (automático) na caixa de diálogo União.
    
    ![A caixa de diálogo União com curinga (automático) destacado.](/tableau/current/pt-br/public/desktop/pt-br/Img/union_pattern_new.png)
3. Insira os critérios de pesquisa que deseja que o Tableau use para encontrar as tabelas a incluir na união.
    
    ![A caixa de diálogo União foi configurada para incluir planilhas com correspondências curinga para 2016.](/tableau/current/pt-br/public/desktop/pt-br/Img/union_pattern_pattern.png)
    
    Por exemplo, você pode digitar **\*2016** na caixa de texto Incluir para unir as tabelas das planilhas do Excel cujos nomes de campo terminam com "2016" em seus nomes.Um critério de pesquisa como esse resultará na união das tabelas Maio2016, Junho2016 e Julho2016 (planilhas do Excel) da conexão selecionada.Nesse caso, a conexão é chamada Vendas e a conexão feita com a pasta de trabalho do Excel que contém as planilhas desejadas estava na pasta trimestre\_3 no diretório de vendas (p.ex., Z:\\sales\\quarter\_3).
4. Clique em Aplicar ou OK para efetuar a união.

### Expandir a pesquisa para encontrar mais dados do Excel, em texto, JSON e .pdf

As tabelas que são disponibilizadas inicialmente para a união são parte do escopo da conexão selecionada.Se deseja unir mais tabelas que estão localizadas fora da pasta atual (para arquivos do Excel, de texto, JSON e .pdf) ou em uma pasta de trabalho diferente(para planilhas do Excel), selecione uma ou ambas as caixas de seleção na caixa de diálogo Unir para expandir a pesquisa.

Por exemplo, suponha que você tenha duas tabelasTodosExcel que terminam com "2016" em seus nomes dentro da pasta atual.A conexão inicial é feita a uma pasta de trabalho do Excel localizada no mesmo diretório mencionado no exemplo anterior, Z:\\vendas\\trimestre\_3.

![A caixa de diálogo União mostra opções de configuração para correspondências curinga.](/tableau/current/pt-br/public/desktop/pt-br/Img/union_pattern_pattern_expand.png)

- **Incluir:** se você inserir **\*2016** na caixa de texto Incluir e deixar os critérios de pesquisa restantes da caixa de diálogo sem alterações, o Tableau procura por todas as planilhas do Excel que terminam com "2016"na pasta atual.
    
    No diagrama abaixo, o item destacado em amarelo representa o local atual, ou seja, a pasta de trabalho do Excel com a qual foi criada uma conexão em "trimestre\_3."A caixa em verde representa as tabelas pertencentes a pastas de trabalho e planilhas unidas como resultado do critério de pesquisa.
    
    ![Uma representação visual de uma estrutura de arquivo.Dois arquivos são destacados.](/tableau/current/pt-br/public/desktop/pt-br/Img/union_pattern_default.png)
- **Incluir + Expandir pesquisa para as subpastas:** se você inserir **\*2016** na caixa de texto Incluir e marcar a caixa de seleção Expandir pesquisa para as subpastas, o Tableau fará o seguinte:
    
    - Pesquisa todas as planilhas do Excel que terminam com "2016" em seus nomes dentro da pasta atual.
    - Pesquisa planilhas do Excel adicionais cujos nomes terminam com "2016" em seus nomes que estão localizadas em pastas de trabalho do Excel em subpastas de "trimestre\_3.".
    
    No diagrama abaixo, o item destacado em amarelo representa o local atual, ou seja, a pasta de trabalho do Excel com a qual foi criada uma conexão em "trimestre\_3.".A caixa em verde representa as tabelas pertencentes a pastas de trabalho e planilhas unidas como resultado do critério de pesquisa.
    
    ![Uma representação visual de uma estrutura de arquivo.Todos os arquivos do Trimestre 3 são destacados.](/tableau/current/pt-br/public/desktop/pt-br/Img/union_pattern_subfolders.png)
- **Incluir + Expandir pesquisa para a pasta pai:** se você inserir **\*2016** na caixa de texto Incluir e marcar a caixa de seleção Expandir pesquisa para a pasta pai, o Tableau fará o seguinte:
    
    - Pesquisa todas as planilhas do Excel que terminam com "2016" em seus nomes dentro da pasta atual, "trimestre\_3."
    - Pesquisa planilhas do Excel adicionais cujos nomes terminam com "2016" em seus nomes que estão localizadas em pastas paralelas de "trimestre\_3.".Neste exemplo, "trimestre\_4" é a pasta paralela.
    
    No diagrama abaixo, o item destacado em amarelo representa o local atual, ou seja, a pasta de trabalho do Excel com a qual foi criada uma conexão em "trimestre\_3."As caixas verdes representam as tabelas que pertencem à pasta de trabalho e às planilhas, que são unidas como resultado deste critério de pesquisa.
    
    ![Uma representação visual de uma estrutura de arquivo.Dois arquivos são destacados no Trimestre 3, e um arquivo é selecionado no Trimestre 4.](/tableau/current/pt-br/public/desktop/pt-br/Img/union_pattern_parent.png)

- **Incluir + Expandir a pesquisa para as subpastas + Expandir a pesquisa para a pasta pai:** se você inserir **\*2016** na caixa de texto Incluir e escolher as caixas de seleção Expandir a pesquisa para as subpastas e Expandir a pesquisa para a pasta pai, o Tableau fará o seguinte:
    
    - Pesquisa todas as planilhas do Excel que terminam com "2016" no nome dentro da pasta atual, "trimestre\_3."
    - Procura por pastas de trabalho adicionais do Excel que estão localizadas nas subpastas da pasta atual, "trimestre\_3."
    
    - Procura por pastas de trabalho adicionais do Excel que estão localizadas em pastas paralelas e subpastas de "trimestre\_3.".Neste exemplo, "quarter\_4" é a pasta paralela.
    
    No diagrama abaixo, o item destacado em amarelo representa o local atual, ou seja, a pasta de trabalho do Excel com a qual foi criada uma conexão.A caixa verde representa as tabelas que pertencem à pasta de trabalho e às planilhas, que são unidas como resultado deste critério de pesquisa.
    
    ![Uma representação visual de uma estrutura de arquivo.Todos os arquivos do Trimestre 3 e Trimestre 4 são destacados.](/tableau/current/pt-br/public/desktop/pt-br/Img/union_pattern_subfolders_parent.png)

**Observação:** ao trabalhar com os dados do Excel, a pesquisa de caracteres curinga incluirá intervalos nomeados, mas excluirá as tabelas encontradas pelo Interpretador de dados.

## Renomear, modificar ou remover uniões

Realize as tarefas básicas de união diretamente na tela da página Fonte de dados.

Para renomear uma união

1. Clique duas vezes na tabela lógica que contém tabelas físicas unidas.
2. Clique duas vezes na tabela da união ou na tela de camada física.
3. Insira um nome para a união.
    
    ![Um cursor destacou o nome da tabela, para que ela possa ser renomeada.](/tableau/current/pt-br/public/desktop/pt-br/Img/union_union_rename.png)

Para adicionar ou remover tabelas na união

1. Clique duas vezes na tabela lógica que contém tabelas físicas unidas.
2. Clique na seta suspensa da união e selecione **Editar união**.
3. Arraste mais tabelas que deseja unir do painel esquerdo, ou focalize uma tabela até que o ícone Remover seja exibido e clique no ícone para remover a tabela.
    
    ![Uma lista de tabelas em uma união é listada.Ao lado de maio de 2016, o cursor aponta para o ícone Remover.](/tableau/current/pt-br/public/desktop/pt-br/Img/union_union_customize.png)
4. Clique em Aplicar ou OK para concluir a tarefa.

Para remover uma união

- Clique duas vezes na tabela lógica que contém tabelas físicas unidas e, em seguida, clique na seta suspensa da união e selecione **Remover**.
    
    ![O menu suspenso ao lado de Compras mostra uma lista de opções.“Remover” é destacado.](/tableau/current/pt-br/public/desktop/pt-br/Img/union_union_remove.png)

## Correspondência de nomes de campo ou ordenação de campos

As tabelas em uma união são combinadas usando nomes de campos correspondentes.Quando você trabalha com dados do Excel, das Planilhas Google, de arquivos de texto ou de arquivos JSON, caso não existam nomes de campo correspondentes (ou as colunas das tabelas não tenham cabeçalhos), é possível fazer com que o Tableau combine as tabelas com base na ordem dos campos nos dados subjacentes ao criar a união e, em seguida, selecionar a opção **Gerar nomes de campo automaticamente** no menu suspenso da união.

![O menu suspenso ao lado de Compras mostra uma lista de opções.“Gerar nomes de campos automaticamente” está destacado.](/tableau/current/pt-br/public/desktop/pt-br/Img/union_union_generatefieldnames.png)

## Metadados sobre uniões

Após criar uma união, campos adicionais sobre ela são gerados e adicionados à grade.Os novos campos fornecem informações sobre de onde vêm os valores originais da união, incluindo os nomes das planilhas e tabelas.Esses campos são úteis quando informações únicas que são cruciais para a sua análise estão incorporadas ao nome da planilha ou tabela.

Por exemplo, as tabelas usadas no exemplo acima armazenam informações únicas de mês e ano no nome da tabela em vez dos dados.Neste caso, você pode usar o campo Nome da tabela que é gerado pela união para acessar estas informações e usá-las em suas análises.

![Uma tabela com uma visão ampliada das colunas Planilha e Nome da tabela.](/tableau/current/pt-br/public/desktop/pt-br/Img/union_metadata.png)

Se um intervalo nomeado é usado em uma união, os valores nulos são exibidos abaixo do campo **Planilha**.

**Observação:** é possível usar os campos gerados por uma união, como **Planilha** ou **Nome da tabela**, como chaves de união.Você pode usar uma tabela unida em uma união com outra tabela ou tabela unida.

## Mesclar campos sem correspondência na união

Quando os campos na união não correspondem ou os campos na união contêm valores nulos.Você pode mesclar os campos não-equivalentes em um único campo usando a opção mesclar para remover os valores nulos.Ao usar a opção Mesclar, os campos originais são substituídos por um novo campo, que exibe o primeiro valor não-nulo para cada linha nos campos não-equivalentes.

Você também pode criar seus próprios cálculos ou, se possível, modificar os dados subjacentes para combinar os campos não equivalentes.

Por exemplo, suponha que uma quarta tabela, "Agosto2016", seja adicionada aos dados subjacentes.Em vez do nome de campo padrão "Cliente", ela apresentará uma versão abreviada denominada "Clnt."

<table><tbody><tr><td><b>August2016</b><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Dia</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Clnt.</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Compras</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Tipo</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Maria</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Crédito</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kathy</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Crédito</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">18</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Vijay</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Dinheiro</td></tr></tbody></table></td></tr></tbody></table>

A união dessas tabelas cria uma única tabela que contém todas as linhas das tabelas, com vários valores nulos.Você pode utilizar a opção Mesclar para combinar os campos de cliente relacionados em um único campo.

<table><tbody><tr><td><p><b>União</b> (com valores nulos)</p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Dia</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="background-color: #b4c8b3;">Cliente</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Compras</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Tipo</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="background-color: #b4c8b3;">Clnt.</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Lane</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">nulo</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Chris</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">nulo</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Juan</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">nulo</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Lisa</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">nulo</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Isaac</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Dinheiro</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">nulo</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sam</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">nulo</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mario</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">nulo</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">15</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Wei</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Dinheiro</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">nulo</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Jim</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Dinheiro</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">nulo</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b4c8b3;">nulo</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Maria</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b4c8b3;">nulo</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Kathy</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">18</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b4c8b3;">nulo</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Dinheiro</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Vijay</td></tr></tbody></table></td><td><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/union_arrow.png" alt="Uma seta grossa apontando para a direita."></p></td><td><p><b>União</b> (com colunas que foram mescladas)</p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Dia</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Compras</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Tipo</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="background-color: #b4c8b3;">Cliente, Clnt.</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Lane</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Chris</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Juan</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Lisa</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Dinheiro</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Isaac</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Sam</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Mario</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">15</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Dinheiro</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Wei</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Dinheiro</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Jim</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Maria</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Kathy</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">18</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Dinheiro</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #b4c8b3;">Vijay</td></tr></tbody></table></td></tr></tbody></table>

Após mesclar os campos, você pode usar o campo gerado a partir da mesclagem em um dinâmico ou divisão, ou usar o campo como uma chave de união.Também é possível alterar o tipo de dado do campo gerado por uma mesclagem.

Para mesclar campos sem correspondência

1. Selecione duas ou mais colunas na grade.
2. Clique na seta suspensa da coluna e, em seguida, selecione **Mesclar campos sem correspondência**.

Para remover uma mesclagem

- Clique na seta suspensa da coluna do campo mesclado e selecione **Remover mesclagem**.

## Visão geral: trabalhando com uniões

### Tableau Desktop e criação na Web (Tableau Cloud e Tableau Server)

- Uma tabela unida pode ser usada em uma união.
- Uma tabela unida pode ser usada em uma união com outra tabela unida.
- Os campos gerados por uma união, Planilha e Nome da tabela, podem ser usados como a chave de união.
- Se um intervalo nomeado for usado em uma união, os valores nulos são exibidos abaixo do campo Planilha.
- O campo gerado por uma mesclagem pode ser usado em uma tabela dinâmica.
- O campo gerado por uma mesclagem pode ser usado como uma chave de união.
- O tipo de dados do campo gerado de uma mesclagem pode ser alterado.
- Tabelas são unidas dentro da mesma conexão.Ou seja, não é possível unir tabelas de diferentes bancos de dados.

### Tableau Desktop somente

- Ao trabalhar com os dados do Excel, a pesquisa de caracteres curinga incluirá intervalos nomeados, mas excluirá as tabelas encontradas pelo Interpretador de dados.
- O campo gerado por uma mesclagem pode ser usado em uma dinamização ou divisão.
- Para unir um arquivo JSON, ele deve ter uma extensão .json, .txt ou .log.Para obter mais informações sobre como trabalhar com os dados JSON, consulte [Arquivo JSON](https://help.tableau.com/current/public/desktop/pt-br/examples_json.htm).
- Ao utilizar a pesquisa por caractere curinga nas tabelas de união em um arquivo .pdf, o resultado da união limita-se às páginas que foram digitalizadas no arquivo .pdf ao qual você se conectou.Para obter mais informações sobre como trabalhar com danos em arquivos .pdf, consulte [Arquivo PDF](https://help.tableau.com/current/public/desktop/pt-br/examples_pdf.htm).
- Os procedimentos armazenados não podem ser unidos.
- Ao trabalhar com dados do banco de dados, é possível converter sua união em SQL personalizado.