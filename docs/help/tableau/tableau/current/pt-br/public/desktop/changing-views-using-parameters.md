---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 35c24f437282112a90b77196b4f7fd1156da1ee944328d75489d91450478c59f
title: Usar parâmetros para tornar as exibições mais interativas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/changing-views-using-parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/changing-views-using-parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 733fafca8547125f387c45493625ef7c67b4aa74d5eb1e1a408c31b8ff25fcb3
description: Use parameters and calculated fields to let viewers interactively change what a view displays.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Usar parâmetros para tornar as exibições mais interativas

Parâmetros são úteis quando se quer adicionar interatividade e flexibilidade ao seu relatório ou experimentar diferentes cenários. Suponha que você não tem certeza de que campos incluir na exibição ou qual layout ficaria melhor para os seus visualizadores. É possível incorporar parâmetros à sua exibição para deixar os visualizadores escolherem como eles querem ver os dados.

Ao usar parâmetros, é necessário vinculá-los à exibição de alguma maneira:

- Você pode usar parâmetros em cálculos e campos calculados usados na exibição.
- Você pode mostrar o controle de parâmetro na exibição para que os usuários selecionem parâmetros.
- É possível referenciar parâmetros em [ações de parâmetro](https://help.tableau.com/current/public/desktop/pt-br/actions_parameters.htm).

Antes de começar, decida quais campos você quer tornar interativos. Por exemplo, é possível permitir que os usuários visualizem as categorias de uma dimensão por cor, ou os dados de vendas de um período de tempo que escolherem, entre outros. O exemplo descrito aqui forma uma tabela para que os usuários possam selecionar as dimensões que serão exibidas nas colunas e filas.

**Assista um vídeo:** para uma apresentação detalhada, assista [Parâmetros | Ah, os lugares que você vai!](https://youtu.be/Xk9HnpmWtsU) (45 minutos).  
  
**Saiba mais**: consulte [Usar parâmetros para adicionar várias exibições à sua visualização](http://www.tableau.com/pt-br/about/blog/2015/7/lrtt-parameters-alter-your-viz-40767) no [blog](https://www.tableau.com/pt-br/about/blog) do Tableau e vários tópicos práticos sobre como usar parâmetros no site [Data School](https://www.thedataschool.co.uk/).

## Criar os parâmetros

Essas etapas usam a pasta de trabalho de amostra Superloja para criar novos parâmetros.

1. Abra Tableau Desktop e abra a pasta de trabalho de amostra “Superloja”.
2. No painel Dados, clique na seta suspensa no canto superior direito e selecione Criar parâmetro.
3. Na caixa de diálogo Criar parâmetro, conclua as seguintes etapas:

1. Nomeie o parâmetro para que os visualizadores possam saber o que acontecerá ao mudá-lo. Esse exemplo utiliza o **Selecionar cabeçalho da Coluna 1**.
2. Para **Tipo de dados**, selecione **Cadeia de caracteres**.
3. Para **Valores admissíveis**, selecione **Lista**, digite **Nenhum** como o primeiro valor na lista, e em seguida pressione **Enter**.
4. Complete a lista digitando os nomes dos campos de dimensão adicionais que você deseja expor ao longo do parâmetro.
    
    **Observação:** Este exemplo usa o nome do cliente, o segmento do cliente e os campos de região, departamento e categoria. Todos eles apresentam dimensões do mesmo tipo de dados (string). Se desejar incluir uma medida, como por exemplo um lucro, nessa lista, uma das opções será converter a medida para um valor de string. Será preciso fazer isso ao construir o campo calculado, usando a função `STR()`. Este artigo engloba apenas os casos de único tipo de dados.
    
    Os nomes **Exibir como** padrão correspondem ao nome de campo, e para este exemplo não é necessário que mudem.
    
    ![](/tableau/current/pt-br/public/desktop/pt-br/Img/change-view-parameters-DPV.png)
5. Clique em **OK** para retornar à caixa de diálogo Campo calculado.

5. Repita o passo anterior para criar os seguintes parâmetros adicionais:
    
    - Selecione o cabeçalho da Coluna 2
    - Selecione o cabeçalho da Fila 1
    - Selecione o cabeçalho da Fila 2
    
    **Dica:** em vez de digitar cada valor na lista, clique em **Adicionar do > Parâmetros** para adicioná-los de **Selecionar o cabeçalho da Coluna 1**.

## Criar os campos calculados

Estas etapas usam a amostra Superstore para criar os campos calculados que vão aproveitar os parâmetros.

1. No painel Dados, clique na seta suspensa no canto superior direito e selecione Criar campo calculado.
2. Na caixa de diálogo Campo calculado, em Nome, digite Categoria da coluna 1.
3. Na caixa de diálogo Campo calculado, para **Fórmula**, faça o seguinte cálculo:
    
    `CASE [Select Column 1 Heading]   WHEN 'Customer Name' THEN [Customer Name]   WHEN 'Customer Segment' THEN [Customer Segment]   WHEN 'Region' THEN [Region]   WHEN 'Department' THEN [Department]   WHEN 'Category' THEN [Category]   ELSE ''   END`
    
    ![](/tableau/current/pt-br/public/desktop/pt-br/Img/change-views-parameters2.png)
    
    Confirme se a mensagem de status indica que a fórmula é válida e depois clique em **OK**.
    
    **Observação:** ELSE corresponde ao valor **Nenhum** incluído no parâmetro, e retornará como uma string vazia.
4. Crie mais três campos calculados, um para cada parâmetro adicional que você criou:
    
    | Nome do parâmetro | Nome de campo calculado |
    | --- | --- |
    | Selecione o cabeçalho da Coluna 2 | Categoria da coluna 2 |
    | Selecione o cabeçalho da Fila 1 | Categoria da fila 1 |
    | Selecione o cabeçalho da Fila 2 | Categoria da fila 2 |
    
    A fórmula básica de cada campo calculado é igual à da etapa anterior, porém cada `statement.` de `CASE` refere-se a um parâmetro diferente.

## Dê aos visualizadores uma maneira de interagir com as exibições

Em seguida, exiba o controle de parâmetro para que os usuários possam selecionar as categorias que eles desejam exibir.

1. Para cada parâmetro criado, faça como a seguir:
    
    Em Parâmetros, clique com o botão direito do mouse e selecione **Mostrar controle de parâmetro**.
    
    ![](/tableau/current/pt-br/public/desktop/pt-br/Img/change-views-parameters4.png)
2. No painel Dados, arraste os campos calculados criados até as divisórias Colunas e Linhas.
3. No painel Dados, arraste uma medida até a exibição. Neste exemplo, **Vendas** localiza-se em **Rótulo** no cartão Marcas.
4. Teste seus parâmetros selecionando campos nos controles de parâmetro.
    
    **Dicas:**
    
    - Organize os campos de dimensão dinâmicos em ordem alfabética.
    - Oculte os rótulos de campo das linhas e colunas.
    
    ![](/tableau/current/pt-br/public/desktop/pt-br/Img/change-views-parameters5.png)
5. Reajuste todos os parâmetros para **Nenhum** e publique a pasta de trabalho no Tableau Server.
    
    ![](/tableau/current/pt-br/public/desktop/pt-br/Img/change-views-parameters6.png)
    
    Os visualizadores podem configurar seus próprios relatórios, salvar as configurações de parâmetro e compartilhar exibições com outros.

## Informações adicionais

Para obter informações sobre a criação dinâmica de exibições, consulte [Trocar medidas usando parâmetros](https://help.tableau.com/current/pro/desktop/pt-br/parameters_swap.htm).

Para obter informações sobre as diferentes áreas da interface do Tableau nas quais é possível criar e incorporar parâmetros, consulte [Criar parâmetros](https://help.tableau.com/current/public/desktop/pt-br/parameters_create.htm) e os tópicos relacionados na Ajuda do Tableau Desktop.

**Isenção de responsabilidade**: este tópico inclui informações sobre parâmetros de um blog de terceiros, [The Information Lab: Data School](http://www.thedataschool.co.uk/blog/). Observe que, ainda que façamos todos os esforços para manter as referências ao conteúdo de terceiros precisas, as informações fornecidas aqui podem mudar sem aviso prévio, de acordo com o conteúdo do site.