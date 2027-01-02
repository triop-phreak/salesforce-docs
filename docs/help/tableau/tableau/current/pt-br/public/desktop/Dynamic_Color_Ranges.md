---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c69a768c8ff8f228807580bf5c8b7d304ff44ca873be30e8c554b18bb92fac0f
title: Intervalos de cor dinâmicos
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/Dynamic_Color_Ranges.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/Dynamic_Color_Ranges.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 43d5be5241ca314c91b3ea03f7c9ca7f3fe43ced7d353307378d050a13a49c36
description: Com intervalos de cores dinâmicos, você pode vincular intervalos de cores ao valor de um parâmetro, permitindo visualizar as tendências dos dados com mais eficiência
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Intervalos de cor dinâmicos

Com intervalos de cores dinâmicos, você pode vincular intervalos de cores ao valor de um parâmetro, permitindo visualizar as tendências dos dados com mais eficiência. Ao usar ações de parâmetros, você pode atualizar dinamicamente os intervalos de cores com base em seleções ou marcações, além de vincular os pontos inicial, central e final do intervalo de cores a um parâmetro. Isso não só permite a personalização, mas também ajuda a ignorar dados discrepantes que podem distorcer a paleta de cores. Você também pode sincronizar os valores de intervalo entre visualizações em um painel, levando a informações mais rápidas.

## Usar tipos de paleta de cores e campos compatíveis

Você pode usar uma faixa de cores dinâmica com campos contínuos, normalmente medidas. Elas podem ser aplicadas a paletas de cores quantitativas no Tableau, incluindo paletas de cores sequenciais e divergentes.

### Paletas de cores sequenciais

Em geral, uma paleta sequencial mostra uma única cor, variando de intensidade. Você deve especificar pelo menos as duas cores finais no intervalo de cores sequenciais.  
  
![Uma opção de paleta de cores sequencial laranja.](/tableau/current/pt-br/public/desktop/pt-br/Img/dcr_sequential.png)

### Paletas de cores divergentes

Uma paleta de cores divergente é como duas paletas sequenciais que compartilham uma cor no meio, mas têm extremos diferentes. Este tipo de paleta mostra dois intervalos de valores usando a intensidade da cor (tão escuro ou claro) para mostrar a magnitude do número e a cor real (laranja ou azul) para mostrar de qual intervalo o número pertence. As paletas divergentes são mais usadas para mostrar a diferença entre números positivos e negativos.  
  
![Uma opção de paleta de cores divergente vermelha e azul no Tableau.](/tableau/current/pt-br/public/desktop/pt-br/Img/dcr_divergeng.png)

## Configurar um intervalo de cores dinâmico com base na seleção de marca

A partir do Tableau 25.3, você pode atualizar automaticamente o intervalo de cores com base nas marcas selecionadas, eliminando a necessidade de fluxos de trabalho separados de parâmetros e ações de parâmetros.

Para configurar os pontos Início, Centro ou Fim da variação de cores:

1. No cartão Marcas, selecione Cor e escolha Editar cores…
2. No menu suspenso do ponto de intervalo desejado (Início, Centro ou Fim), selecione Atualizar na interação.
3. Retorne à visualização e clique em uma marca para definir o valor correspondente para o ponto de intervalo escolhido.

Repita esse processo para quaisquer outros pontos de intervalo que você deseja atualizar dinamicamente.  
  
![Caixa de diálogo Editar cores com opção para definir início, centro e fim para atualizar na interação.](/tableau/current/pt-br/public/desktop/pt-br/Img/dynamic_color_selection.png)

## Configurar uma faixa de cores dinâmica com um parâmetro existente

Você também pode configurar um intervalo de cores dinâmico em qualquer campo quantitativo e contínuo usado em um parâmetro existente.

1. Depois que seu parâmetro tiver sido configurado, selecione Cores no cartão Marcas.
2. Selecione Editar Cores…
3. Na caixa de diálogo Editar cores, expanda o menu suspenso ao lado do ponto inicial e final. Você pode escolher Automático ou Personalizado ou pode usar um parâmetro para definir que a variação de cores seja atualizada dinamicamente com ações de parâmetro.  
      
    ![Configure um intervalo de cores dinâmico com a caixa de diálogo Editar cor.](/tableau/current/pt-br/public/desktop/pt-br/Img/dcr_edit_colors.png)

## Conectar uma faixa de cores dinâmica a uma ação de parâmetro

Você pode digitar qualquer valor que desejar em um controle de parâmetro para garantir um contraste de cor mais eficiente. Para uma solução mais interativa, você pode configurar o parâmetro para que o ponto do intervalo de cores esteja atrelado a uma ação de parâmetro.

1. Para fazer isso, [crie uma ação de parâmetro](https://help.tableau.com/current/pro/desktop/pt-br/actions_parameters.htm#Create) com essas propriedades:
2. Defina a planilha de origem para a planilha ou uma planilha em um painel.
3. Defina o parâmetro de destino como o parâmetro que você deseja vincular à faixa de cores dinâmica.
4. Defina o Campo de origem como uma medida contínua usada para codificar a cor.
5. Defina a agregação:
    
    - Use Mínimo ou Primeiro quartil para o início da variação de cores.
    - Use Máximo ou Terceiro quartil para o final da variação de cores.
6. Certifique-se de que a limpeza da seleção estará definida como Manter valor atual. Isso garante que as alterações da paleta de cores persistam entre as interações.  
      
    ![Adicione uma caixa de diálogo de ação de parâmetro com uma faixa de cores dinâmica definida como um campo contínuo.](/tableau/current/pt-br/public/desktop/pt-br/Img/dcr_parameteraction.png)

Com essa ação de parâmetro, sua variação de cores é atualizada dinamicamente à medida que você interage com marcas na visualização.

## Entender as limitações e os casos extremos

Os intervalos de cores dinâmicos não são atualizados dentro [Histórias](https://help.tableau.com/current/pro/desktop/pt-br/stories.htm).

Se você excluir o parâmetro usado para o intervalo de cores dinâmico, o valor do intervalo será definido como o valor do parâmetro mais recente. Na próxima vez que editar a cor, você receberá uma mensagem para escolher um novo parâmetro para a variação dinâmica de cores.