---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ea7a1e9cbffed46b8f095c7587422cd16e3e4781aa5d2a58dbf57acb4829e3e9
title: Introdução a cálculos no Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/calculations_calculatedfields_create.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/calculations_calculatedfields_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d0e118c9cf6e631582418f8ab82a4629a5861664d556081bd4a49a7d2d298806
description: Get started creating and editing calculated fields in Tableau using the calculation editor.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Introdução a cálculos no Tableau

Este artigo descreve como criar e usar campos calculados no Tableau, e usa um exemplo como guia.

Você aprenderá os conceitos de cálculos no Tableau e como criar e editar um campo calculado. Alem disso, aprenderá a trabalhar com o editor de cálculo e usar um campo calculado na exibição.

Se esta é a primeira vez que usa os cálculos do Tableau ou cria campos calculados, está no lugar certo.

## Por que usar campos calculados

Os campos calculados permitem a criação de novos dados a partir de dados já existentes na fonte de dados. Ao criar um campo calculado,um novo campo (ou coluna) é criado na fonte de dados, os valores ou membros desse campo são determinados por um cálculo controlado por você. Esse novo campo calculado é salvo na fonte de dados do Tableau e pode ser usado para criar visualizações mais robustas. Não se preocupe, os dados originais permanecem intocados.

Há diversas razões para usar campos calculados. Alguns exemplos podem incluir:

- Para segmentar dados
- Para converter o tipo de dados de um campo, como converter uma cadeia de caracteres em uma data.
- Para agregar dados
- Para filtrar resultados
- Para calcular proporções

## Tipos de cálculos

Você cria campos calculados usando os cálculos. Há três principais tipos de cálculos que podem ser usados para criar campos calculados no Tableau:

- **Cálculos básicos** - Os cálculos básicos permitem transformar valores ou membros no nível de detalhe da fonte de dados (um cálculo a nível de linha) ou no nível de detalhe da visualização (um cálculo agregado).
- **Expressões a nível de detalhe (LOD)** - Como os cálculos básicos, os cálculos LOD permitem computar valores no nível da fonte de dados e de visualização. Contudo, os cálculos LOD dão ainda mais controle no nível de granularidade que deseja computar. Eles podem ser executados em um nível mais granular (INCLUDE), menos granular (EXCLUDE) ou totalmente independente (FIXED) de acordo com a granularidade da visualização.
    
    Para obter mais informações, consulte [Criar expressões de nível de detalhe no Tableau](https://help.tableau.com/current/public/desktop/pt-br/calculations_calculatedfields_lod.htm).
- **Cálculos de tabela** - Os cálculos de tabela permitem transformar valores apenas no nível de detalhe da visualização. Para obter mais informações, consulte [Transformar valores com cálculos de tabela](https://help.tableau.com/current/public/desktop/pt-br/calculations_tablecalculations.htm).

O tipo de cálculo escolhido depende das necessidades da análise e a pergunta que deseja responder.

## Criar um campo calculado

Depois de determinar o tipo de cálculo que deseja usar, é hora de criar um campo calculado. Este exemplo usa um cálculo básico.

**Observação**: ele usa a fonte de dados **Sample-Superstore** que acompanha o Tableau Desktop. Para acompanhar as etapas neste artigo, conecte-se à fonte de dados **Sample-Superstore** salva e navegue até **Planilha 1**.

1. No Tableau, selecione **Análise** > **Criar campo calculado**.
2. No Editor de cálculo aberto, faça o seguinte:
    
    - Insira um nome para o campo calculado. Neste exemplo, o campo é chamado **Taxa de desconto**.
    - Insira uma formula. Este exemplo usa a seguinte fórmula:
        
        IIF(\[Sales\] !=0, \[Discount\]/\[Sales\],0)
        
        Esta forma verifica se as vendas não igualam a zero. Se verdadeiro, retorna a taxa de desconto (Desconto/Vendas); se falso, retorna zero.
    
    > [!TIP]
    > 
    > **Dica**: para visualizar a lista de funções disponíveis, clique no ícone de triângulo do lado direito do Editor de cálculo.  
    > ![Caixa de diálogo Cálculo mostrando uma fórmula que usa a função IIF para verificar se uma condição é atendida e retorna um valor se for verdadeiro, outro valor se for falso e um terceiro valor opcional ou NULL se for desconhecido.](/tableau/current/pt-br/public/desktop/pt-br/Img/calc_field3.png)  
    > Cada função inclui sintaxe, uma descrição e um exemplo para referência. Clique duas vezes em uma função na lista para adicioná-la à fórmula. Para obter mais dicas, consulte [Dicas para trabalhar com campos calculados no Tableau](https://help.tableau.com/current/public/desktop/pt-br/calculations_calculatedfields_tips.htm).
3. Ao terminar, clique em OK.O novo campo calculado é adicionado ao painel Dados como uma medida porque retorna um número. Um sinal de igual (=) aparece próximo ao ícone do tipo de dados. Todos os campos calculados têm ícones de igual (=) próximos a eles no painel **Dados**.

## Usar um campo calculado na exibição

### Etapa 1: criar a exibição

1. No painel Dados, arraste Região até a divisória Colunas.
2. No painel Dados, arraste Categoria até a divisória Linhas.
3. Na divisória Linhas, clique no ícone mais (+) no campo Categoria para detalhar a Subcategoria.

### Etapa 2: adicionar o campo de território à exibição

1. No painel Dados, arraste Taxa de desconto para Cor no cartão Marcas. A exibição é atualizada para destacar a tabela.
    - As pastas têm um grande desconto na região Central. Observe que a Taxa de desconto é agregada automaticamente como uma soma.
2. Na divisória Linhas, clique com o botão direito do mouse em SUM(Taxa de desconto) e selecione Medida (Soma) > Medida. A exibição atualiza a média da taxa de desconto.

![Um mapa de variações que exibe taxas médias de desconto por categoria, subcategoria e região.](/tableau/current/pt-br/public/desktop/pt-br/Img/calcs_create3.png)

## Editar um campo calculado

Caso seja necessário alterar um cálculo, edite o campo calculado e ele será atualizado em toda a pasta de trabalho.

Para editar um campo calculado

1. No painel **Dados**, clique com o botão direito do mouse no campo calculado e selecione **Editar**.
2. No Editor de cálculo aberto, faça o seguinte:
    
    - Edite o nome do campo calculado.
    - Atualize a fórmula.
    
    Neste exemplo, a fórmula sofre uma alteração para retornar uma taxa de desconto de pedidos de até USD 2.000 nas vendas:
    
    IIF(\[Sales\] > 2000, \[Discount\]/\[Sales\],0)
3. Clique em **OK**.  
    A exibição é atualizada para refletir as alterações automaticamente. Você _não_ precisa adicionar o campo calculado à exibição novamente.

![Um mapa de variações que exibe a taxa média de desconto em várias categorias e subcategorias de produtos por região.](/tableau/current/pt-br/public/desktop/pt-br/Img/calcs_create4.png)

## Consulte também

[Como entender os cálculos no Tableau](https://help.tableau.com/current/public/desktop/pt-br/calculations_calculatedfields_understand.htm)

[Escrever cálculos no Tableau](https://help.tableau.com/current/public/desktop/pt-br/functions_operators.htm)

[Funções no Tableau](https://help.tableau.com/current/public/desktop/pt-br/functions.htm)

[Criar expressões de nível de detalhe no Tableau](https://help.tableau.com/current/public/desktop/pt-br/calculations_calculatedfields_lod.htm)

[Transformar valores com cálculos de tabela](https://help.tableau.com/current/public/desktop/pt-br/calculations_tablecalculations.htm)