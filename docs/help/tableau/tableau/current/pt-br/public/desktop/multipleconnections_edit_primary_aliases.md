---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e7742a824e079e8a1f64777a858f5fbcf3036a5a06190b4cb28d09c872483a9e
title: Edit Primary Aliases
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/multipleconnections_edit_primary_aliases.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/multipleconnections_edit_primary_aliases.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 04f44d48d2eebcd84931cc428d8789a2bb58c133d68c731c6834701e4f81b4bc
description: Alias field values using data blending to rename dimension values.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Valores do campo de alias usando a combinação de dados

A combinação de dados é um método de combinação de dados. A combinação de dados funciona complementando os dados da fonte de dados primária com os dados da fonte de dados secundária.

O alias é o nome alternativo que pode ser atribuído a um valor no campo dimensão. . Use aliases para renomear valores específicos dentro de uma dimensão. Isso pode ser útil quando o usuário deseja mostrar valores de dimensão mais relevantes ou descritivos na sua exibição que os fornecidos pelos dados originais.

Use a combinação de dados como método para criar novos aliases de valores na fonte de dados usando os valores de campo de outra fonte de dados. Para fazer isso, deve haver um campo na fonte de dados secundária que contenha aliases de um campo na fonte de dados primária.

Por exemplo, se uma fonte de dados primária contiver informações sobre fruta, incluindo nomes de fruta e valores de código associados à fruta. Uma fonte de dados secundária contém um campo com valores de código mais descritivos.

<table><colgroup></colgroup><tbody><tr><td><b>Fonte de dados primária</b><table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Fruta</b></td><td><b>ID da fruta</b></td></tr><tr><td>Maçã</td><td>A</td></tr><tr><td>Banana</td><td>B</td></tr></tbody></table></td><td><b>Fonte de dados secundária</b><table class="table--plain"><colgroup><col></colgroup><tbody><tr><td><b>ID alternativa</b></td></tr><tr><td>APP</td></tr><tr><td>BAN</td></tr></tbody></table></td></tr></tbody></table>

Criar novos aliases em um campo na sua fonte de dados primária possibilita a criação de uma exibição que substitui os valores de código originais pelos valores de código mais descritivos.

**Observação:** depois de usar a fonte de dados secundária para fornecer aliases para a fonte de dados primária, você não precisará mais da fonte de dados secundária e poderá fechá-la.

### Para os valores de campo do alias

1. Configure as fontes de dados primárias e secundárias e estabeleça uma relação entre elas. Para obter mais informações, consulte [Combinar os dados](https://help.tableau.com/current/public/desktop/pt-br/multiple_connections.htm#step4relationships). As fontes de dados usadas neste exemplo são Barraca de frutas e ID alternativa.
    
    ![Um painel de dados com o valor Barraca de frutas selecionado.](/tableau/current/pt-br/public/desktop/pt-br/Img/blending_editprimaryalias_ex_main.png)
2. Selecione a fonte de dados primária no painel Dados e, em seguida, arraste o campo no qual deseja criar o alias para a exibição.
    
    Para este exemplo, Barraca de frutas é a fonte de dados primária.
3. Selecione a fonte de dados secundária no painel Dados e arraste o campo que contém as informações do alias para a exibição.
    
    Para este exemplo, ID alternativa é a fonte de dados secundária. **Observação:** o campo usado para criar o alias para os valores de campo na fonte de dados primária não pode ser o campo de vinculação usado para vincular as fontes de dados primárias e secundárias.
    
    Neste exemplo, o campo ID alternativa, na fonte de dados secundária, contém as informações de aliases necessárias pelo campo Barraca de frutas, na fonte de dados primárias.
    
    ![Uma tabela exibindo IDs de frutas e suas IDs alternativas.](/tableau/current/pt-br/public/desktop/pt-br/Img/blending_editprimaryalias_ex_primarysecondary.png)
4. Clique com o botão direito do mouse (clique pressionando a tecla Control, no Mac) no campo da fonte de dados secundária e selecione Editar aliases primários.
    
    Os valores na fonte de dados primária devem ter valores de alias correspondentes na fonte de dados secundária. Um asterisco sob Com alias confirma que as fontes de dados têm valores de alias correspondentes.
    
    ![Uma caixa de diálogo para editar aliases de uma ID de fruta.](/tableau/current/pt-br/public/desktop/pt-br/Img/blending_editprimaryalias_ex_dialog.png)

**Observação:** se o asterisco não for mostrado abaixo de Com alias, então, a fonte de dados secundária não tem os aliases correspondentes para combinar os valores de campo na fonte de dados primária, ou há mais de um valor de campo na fonte de dados primária com o mesmo alias da fonte de dados secundária. Em casos como este, não é possível criar aliases para os valores de campo na fonte de dados primária com dados da fonte de dados secundária.

6. Clique em OK. Os valores de alias na fonte de dados secundária substituem os valores de campo na fonte de dados primária. Neste exemplo, os valores de código mais descritivos do campo ID alternativa substituem os valores no campo ID da fruta.
    
    ![Um painel com as linhas ID de fruta e ID alternativa.](/tableau/current/pt-br/public/desktop/pt-br/Img/blending_editprimaryalias_ex_aliased.png)
7. (Opcional) Selecione a fonte de dados secundária no menu Dados e selecione Fechar.