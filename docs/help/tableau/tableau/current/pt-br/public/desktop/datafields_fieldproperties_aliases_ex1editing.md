---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8990fe8ad8c6c4362b9a157cbd83a3cf8d4e0fa8488d524e608180a485d3f009
title: Criar aliases para renomear membros na exibição
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/datafields_fieldproperties_aliases_ex1editing.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/datafields_fieldproperties_aliases_ex1editing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f46fbf6bbeb38dbb67ed0c3892f559553876008afb1c87322cfa71830a609d22
description: Create aliases to rename dimension members so they display differently in the view.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Criar aliases para renomear membros na exibição

Crie aliases (nomes alternativos) para membros em uma dimensão para que os rótulos apareçam de modo diferente na exibição.

Só é possível criar aliases para os membros de dimensões discretas. Eles não podem ser criados para dimensões contínuas, datas ou medidas.

## Para criar um alias

1. No painel Dados, clique com o botão direito do mouse em uma dimensão e selecione Aliases.
    
    ![Um menu suspenso que fornece opções para adicionar à planilha, duplicar, renomear, ocultar, criar aliases, converter para medida, alterar o tipo de dados e atribuir uma função geográfica.](/tableau/current/pt-br/public/desktop/pt-br/Img/datasource_edit_alias.png)
    
    **Dica**: se a opção **Aliases** não aparecer na caixa de diálogo, verifique se você não está conectado a uma fonte de dados publicada e o campo que você está tentando alias é uma dimensão discreta.
2. Na caixa de diálogo Editar aliases, em **Valor (Alias)**, selecione um membro e insira um novo nome.
    
    ![Janela Editar aliases com a coluna Valor (Alias) destacada e aliases inseridos para três valores.](/tableau/current/pt-br/public/desktop/pt-br/Img/datasaource_edit_alias3.png)
    
    **Dica**: para redefinir os nomes dos membros de volta aos nomes originais, clique em Limpar Aliases.
3. Para salvar as alterações:
    
    - No Tableau Desktop, clique em **OK**.
    - No Tableau Server ou no Tableau Cloud, clique no ícone **X** no canto superior direito da caixa de diálogo.

Ao adicionar o campo à exibição, os nomes de alias aparecem como rótulos na exibição. Por exemplo,

![Gráfico de barras de vendas por segmento.](/tableau/current/pt-br/public/desktop/pt-br/Img/datasource_edit_alias2.png)

## Quando a opção Alias não está disponível

### Medidas não podem ter um novo alias

O Tableau não permite o realinhamento de medidas porque isso envolve a modificação dos próprios valores dos dados. Se você tiver um campo em seus dados que contenha valores como _0_ e _1_, mas na verdade codifica informações como _no_ e _yes_, o Tableau interpretará isso como uma medida contínua. Você pode convertê-lo em uma dimensão discreta e, em seguida, atribuir novo alias aos valores. Para obter mais informações sobre discretas versus contínuas e dimensões versus medidas, consulte:

- [Dimensões e medidas, azul e verde](https://help.tableau.com/current/public/desktop/pt-br/datafields_typesandroles.htm)
- [Converter uma medida em uma dimensão](https://help.tableau.com/current/public/desktop/pt-br/datafields_typesandroles_convertdimtomeas.htm)
- [Converter campos entre discretos e contínuos](https://help.tableau.com/current/public/desktop/pt-br/datafields_typesandroles_convertdisctocont.htm)

### Fontes de dados publicadas

Como alternativa, a opção Alias pode estar ausente para uma dimensão discreta, porque você está conectado a uma fonte de dados publicada. Ao usar uma fonte de dados publicada, não é possível criar ou editar aliases. Você só pode alterar aliases nos campos criados em sua pasta de trabalho. Você pode editar aliases para o campo Nomes de medidas na fonte de dados publicada, a menos que eles tenham sido definidos antes da publicação. Se você não tiver publicado a fonte de dados, poderá duplicar o campo (clique com botão direito em > **Duplicar**) e editar o alias no campo duplicado sem restrição.