---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eeae54d9f5210e1a3cd3e06bd14d1a977d72754a4d0a805231fc17a841a72f3c
title: Janela Exibir dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/viewdatamodel.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/viewdatamodel.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 69fbc9b4e693da60a2b1b4acb0c06bb3e796b55a3aa81fde358fc9dbc57594ca
description: Use View Data Model to understand the structure of your data source.
---
[Pular para o conteúdo principal](#main-content)

# Use o modelo de dados de exibição para entender a fonte de dados

Exibir modelo de dados permite que você veja a estrutura da sua fonte de dados enquanto estiver no contexto da visualização. Em vez de alternar entre uma visualização e a guia da fonte de dados para verificar como as tabelas estão relacionadas, você pode abrir uma caixa de diálogo enquanto estiver em uma guia da planilha. Assim como o editor de cálculo, esta caixa de diálogo permite que você interaja com a visualização enquanto ela estiver aberta.

## Ativar Exibir modelo de dados

Para acessar a caixa de diálogo Exibir modelo de dados, abra o menu Planilha e selecione Exibir modelo de dados.

- Como alternativa, use o atalho de teclado Ctrl+Shift+I (Windows) ou Command+Shift+I (Mac).

Aparece uma caixa de diálogo que mostra o modelo de dados da fonte de dados ativa como um auxílio visual durante a criação de visualizações.

![A interface de criação do Tableau com a caixa de diálogo Exibir modelo de dados aberta](/tableau/current/pt-br/public/desktop/pt-br/Img/viewdatamodel.png)

## Usar Exibir modelo de dados

**Ocultar Tabelas não utilizados**

Com Ocultar tabelas não utilizadas ativado, adicionar e remover campos na visualização atualizará automaticamente o diagrama de Exibir modelo de dados. Isso pode ser especialmente útil para [compreender a relação de nível de campo em fontes de dados com várias tabelas base](https://www.google.com/url?q=https://help.tableau.com/current/pro/desktop/pt-br/datasource_mfr_multiple_base_tables.htm%23fieldlevel-relatedness-in-the-analysis&sa=D&source=docs&ust=1732549180113477&usg=AOvVaw3EpjTNuL_nmSIkkr5zC28v).

**Ver de qual tabela é um campo**

Selecione um campo em uma divisória para ver o modelo de dados destacar sua tabela nativa. Nesta imagem, o campo **Piloto de ônibus** na divisória Cor é da tabela **Alunos**, como indicado pelo brilho ao redor dessa tabela.

![](/tableau/current/pt-br/public/desktop/pt-br/Img/viewdatamodel_indicatedtable.png "Efeito de brilho ao redor da tabela relevante na caixa de diálogo exibir modelo de dados")

**Somente leitura**

Exibir modelo de dados é somente leitura e não permite que você inspecione detalhes do modelo de dados (como cláusulas de relacionamento ou configurações de opções de desempenho para um relacionamento, ou a camada física subjacente de uma tabela). Esses detalhes estão disponíveis apenas na guia Fonte de dados.

## Trabalhar com várias fontes de dados

Exibir modelo de dados exibe a fonte de dados ativa. A fonte de dados considerada ativa depende se há ou não um campo na visualização.

- **Se a guia da planilha tiver pelo menos um campo em uso**, a caixa de diálogo sempre mostrará essa fonte de dados, independentemente de qual fonte de dados estiver selecionada no painel Dados.
    - O modelo de dados não pode ser exibido para fontes de dados de cubo ou planilhas com combinação de dados ativa.
- **Se a guia da planilha estiver vazia**, a caixa de diálogo do modelo de dados de exibição exibirá qualquer fonte de dados selecionada no painel Dados. Você pode alternar entre as fontes de dados para visualizar cada modelo de dados por vez.
- **Se houver camadas de mapa** envolvendo múltiplas fontes de dados, qualquer camada de mapa que esteja ativa determina qual fonte de dados estará ativa.

## Ocultar Tabelas não utilizados

Com o botão de alternância Ocultar tabelas não utilizadas, você pode alternar entre ver a fonte de dados inteira e uma versão reduzida que mostra apenas tabelas em uso na visualização. Neste contexto, _em uso_ significa que a tabela:

- tem um campo na visualização;
- é uma tabela de passagem usada para relacionar campos usados na visualização de tabelas sem relacionamento direto entre elas.

![a caixa de diálogo de exibir modelo de dados mostrando três tabelas quando apenas dois campos estão em uso na visualização](/tableau/current/pt-br/public/desktop/pt-br/Img/viewdatamodel_passthroughtable.png)

Nesse caso, a visualização consiste em dois campos, um da tabela Inventário e um da tabela Subcategoria. A tabela Produtos está presente quando Ocultar tabelas não utilizadas está ativado porque as tabelas Inventário e Subcategoria estão relacionadas aos Produtos, mas não diretamente entre si. Produtos é uma tabela de passagem e é necessária no diagrama do modelo de dados.

**Observação**: ocultar tabelas não utilizadas não está disponível para planilhas em branco.