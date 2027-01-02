---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe9d17f81ffd1746879b114a5405321e9079f179578c1525d762d8dbbc00c784
title: Criar uma pirâmide de população
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/population_pyramid.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/population_pyramid.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 19d5f47ca72beee678c5a01f7a5ac82f8dcc0a291ddff923e27994cd8b1f75e1
description: Create a population pyramid to show distribution of age groups in a population.
products:
  - Tableau Desktop
  - Tableau Public
---
[Pular para o conteúdo principal](#main-content)

# Criar uma pirâmide de população

Uma pirâmide de população, também conhecida como diagrama da estrutura de idade, mostra a distribuição de várias faixas etárias em uma população.

Uma distribuição comum frequentemente usada com este tipo de visualização é a população feminina e masculina por idade. Para criar uma pirâmide de população usando o Tableau, primeiro separe a população (medida) em dois grupos, feminino e masculino e, em seguida, crie "compartimentos" para as faixas etárias que pretende representar na pirâmide populacional.

Por exemplo, suponha que você esteja trabalhando com uma tabela do United States Census Bureau (Agência do Censo dos Estados Unidos) que contém dados de população, sexo e idade.

Para criar um compartimento e dividir uma medida em dois grupos.

1. Baixe e abra a pasta de trabalho a seguir no Tableau Public.
    1. Vá para [https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateaPopulationPyramid/Sheet1](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateaPopulationPyramid/Sheet1).
    2. Clique em Baixar pasta de trabalho no canto superior direito e abra a pasta de trabalho.
2. Selecione Planilha > Limpar > Planilha.
3. No painel Dados, clique com o botão direito do mouse no campo **Idade** e selecione Criar > Compartimentos.
4. Na caixa de diálogo Criar compartimentos, insira um tamanho de compartimento com base nas faixas etárias de interesse e clique em OK.
    
    Neste exemplo, o tamanho do compartimento é 10. Isso significa que os coortes de idade são definidos em incrementos de 10 anos.
    
    ![Caixa de diálogo Editar compartimento para adicionar novo nome de campo e especificar o tamanho dos compartimentos.](/tableau/current/pt-br/public/desktop/pt-br/Img/pop_pyra_bin.png)
5. Arraste o compartimento que você acabou de criar até a divisória Linhas.
    
    ![Uma tabela com faixas etárias de 0 a 80.](/tableau/current/pt-br/public/desktop/pt-br/Img/pop_pyra_initial.png)
6. Selecione Análise > Criar campo calculado e faça o seguinte:
    
    - Nomeie o cálculo. Para este exemplo, digite **População masculina**.
    - Insira uma fórmula similar à seguinte para isolar o constituinte masculino da população:
        
        `IF [Gender] = 1 THEN [ESTBASE2010] END`
        
        Neste caso, os dados do censo definiu o valor Sexo para masculino como "1". O campo "ESTBASE2010" contém valores estimados de população.
7. Similar à etapa 5, selecione Análise > Criar campo calculado e, em seguida, faça o seguinte:
    
    - Nomeie o cálculo. Para este exemplo, digite **População feminina**.
    - Insira uma fórmula similar à seguinte para isolar o constituinte feminino da população:
        
        `IF [Gender] = 2 THEN [ESTBASE2010] END`
        
        Neste caso, os dados do censo definiu o valor Sexo para feminino como "2". O campo "ESTBASE2010" contém valores estimados de população.
8. Arraste os campos calculados que você criou até a divisória Colunas e o campo **Sexo** até a divisória Cor.
    
    **Observação:**Para alterar as atribuições de cor, clique na divisória Cor e em Editar cores.
9. Clique com o botão direito no eixo para População masculina, selecione Editar eixo e marque a caixa de seleção Inverso para inverter a ordem em que os valores são exibidos no eixo e, em seguida, clique em OK.
    
    ![Uma caixa de diálogo para editar um eixo, completa com opções de intervalo, escala e títulos.](/tableau/current/pt-br/public/desktop/pt-br/Img/pop_pyra_axis.png)

Após alterar a ordem de classificação do compartimento, a pirâmide da população fica similar à seguinte:

![Gráfico de barras ilustrando a comparação das populações masculina e feminina por faixa etária.](/tableau/current/pt-br/public/desktop/pt-br/Img/pop_pyra_final.png)