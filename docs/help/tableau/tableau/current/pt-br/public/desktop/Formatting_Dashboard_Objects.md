---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 97cb1d27ff67fe1bd5bde38b2eaaf99092b5c79fa238a985d32c936412af6296
title: Formatar objetos do painel
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/Formatting_Dashboard_Objects.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/Formatting_Dashboard_Objects.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f11085dcc3ab9267e158b321663ec1b851d259ea5d087572fb236ff2575efac5
description: Format dashboard objects with padding, borders, background shading, and rounded corners.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Formatar objetos do painel

Você pode formatar seus objetos de painel para criar uma aparência moderna e refinada para seus painéis.Use o preenchimento para adicionar espaço em branco dentro e ao redor dos objetos do painel.Use bordas e sombreamento de fundo para ajudar a distinguir e agrupar itens relacionados, facilitando a navegação pelo painel.A partir do Tableau 2026.1, você pode usar a configuração de raio de canto para aplicar cantos arredondados a itens individuais, como planilhas, caixas de texto e imagens.

![Um objeto de painel com cantos arredondados aplicados.A: raio superior esquerdo e superior direito definido como 12 e raio inferior esquerdo e inferior direito definido como 0.B: todos os cantos iguais e definidos como 12.C: todos os cantos iguais e definidos como 300.](/tableau/current/pt-br/public/desktop/pt-br/Img/formatting_roundedcorners.png)  
Um objeto de painel com cantos arredondados aplicados.  
**A:** raio superior esquerdo e superior direito definido como 12 e raio inferior esquerdo e inferior direito definido como 0.**B**: todos os cantos iguais e definidos como 12.**C**: todos os cantos iguais e definidos como 300.

![Preenchimento, bordas e cores de fundo ao redor dos contêineres do painel.](/tableau/current/pt-br/public/desktop/pt-br/Img/dashboard_spacing_concepts.png)  
Um objeto de painel com borda e estilo de preenchimento.  
**A**: preenchimento externo, **B**: borda azul e **C**: preenchimento interno com um fundo azul-claro (sombreamento) aplicado.  

## Arredondar os cantos de um item de painel

1. Abra um painel no Tableau.Se estiver usando Tableau Desktop, certifique-se de usar a versão 2026.1 ou posterior do Tableau.
2. Selecione o objeto de painel que você deseja formatar.
3. No painel Layout, localize as configurações de Raio de canto.

Expanda o menu suspenso e insira um valor para o raio de canto ou use as setas para aumentar ou diminuir os valores.

- Para dar a todos os cantos o mesmo arredondamento, selecione Todos os cantos iguais.
- Para especificar valores diferentes para cada canto, desmarque Todos os cantos iguais e insira valores individuais para os cantos superior esquerdo, superior direito, inferior esquerdo e inferior direito.  
      
    ![O menu suspenso Raio de canto com opções para editar valores para canto superior esquerdo, superior direito, inferior esquerdo, inferior direito ou manter todos os cantos iguais.](/tableau/current/pt-br/public/desktop/pt-br/Img/formatting_cornerradiusmenu.png)
    
    O Tableau recorta o conteúdo do objeto para que fique dentro dos cantos arredondados, garantindo uma aparência limpa.

### Dicas de design para cantos arredondados

- **Mantenha a simplicidade**: para a maioria dos painéis, um raio de canto moderado e consistente em todos os objetos parece melhor.
- **Verifique seus contêineres**: os itens dentro de contêineres verticais ou horizontais não serão cortados pelos cantos arredondados do contêiner.Aplique o arredondamento diretamente nos itens individuais dentro do contêiner.
- **Adicione preenchimento interno ao conteúdo cortado**: se os cantos arredondados fizerem com que muito conteúdo seja cortado, você poderá adicionar preenchimento interno para restaurar algum espaço.
- **Priorize o estilo no nível do painel:** use o menu de formatação do painel em vez do estilo no nível do objeto.Isso garante uma aparência mais limpa e unificada em todo o layout.
- **Verifique suas exportações**: quando você exportar seu painel para um PDF ou uma imagem, verifique se os cantos arredondados correspondem ao que você vê no navegador ou na área de trabalho.

## Adicionar preenchimento a um item do painel

O preenchimento externo cria espaço entre os objetos do painel para ajudar a separar visualmente suas visualizações e reduzir a confusão do painel.

O preenchimento interno cria espaço entre a borda do contêiner e a visualização.Isso ajuda a garantir que as marcas não sejam cortadas ou escondidas pela borda.

1. Abra um painel no Tableau.
2. Selecione o objeto de painel que você deseja modificar.
3. No painel Layout, localize as configurações Preenchimento externo e Preenchimento interno.
4. Insira um valor para o preenchimento ou use as setas para aumentar ou diminuir os valores.

- Para dar a todos os lados o mesmo preenchimento, expanda o menu suspenso e selecione Todos os lados iguais.
- Para especificar valores diferentes para cada lado, desmarque Todos os lados iguais e insira valores individuais para os lados superior, inferior, esquerdo e direito.  
    ![Um menu de preenchimento externo com uma caixa de seleção Todos os lados iguais e campos de entrada numéricos para preenchimento superior, inferior, esquerdo e direito.](/tableau/current/pt-br/public/desktop/pt-br/Img/formatting_paddingsettings.png)

### Dicas de design para espaçar itens do painel

- **Personalizar o preenchimento lateral para precisão:** cancele a seleção de Todos os lados iguais para ajustar o preenchimento de um único lado, permitindo alinhar objetos com precisão perfeita de pixels.
- **Eliminar lacunas para projetos contínuos**: defina o preenchimento externo como zero para itens adjacentes para criar uma aparência unificada e contínua entre os elementos de layout.

![](/tableau/current/pt-br/public/desktop/pt-br/Img/formatting_innerpadding0.png)  
Preenchimento interno definido como 0.  

![Objeto de painel com preenchimento interno definido como 50.](/tableau/current/pt-br/public/desktop/pt-br/Img/formatting_innerpadding20_299x390.png)  
Preenchimento interno definido como 50.

![Objetos de painel lado a lado com ambos os preenchimentos externos definidos como 0.](/tableau/current/pt-br/public/desktop/pt-br/Img/formatting_outerpadding0.png)  
Preenchimento externo com todos os lados para ambos os objetos de painel definidos como 0.

![Preenchimento externo com todos os lados para ambos os objetos de painel definidos como 20.](/tableau/current/pt-br/public/desktop/pt-br/Img/formatting_outerpadding20_-_Copy.png)  
Preenchimento externo com todos os lados para ambos os objetos de painel definidos como 20.

## Adicionar bordas e sombreamento de fundo a um item do painel

Enquanto o preenchimento ajuda a espaçar com precisão os itens no painel, as bordas e as cores de fundo ajudam a destacá-los visualmente.

**Observação:** se não for possível alterar a borda ou a cor de fundo para um item em particular do painel, altere a sua [formatação no nível da planilha](https://help.tableau.com/v0.0/pro/desktop/pt-br/formatting_worksheet.htm).

1. Abra um painel no Tableau.
2. Selecione o objeto de painel que você deseja modificar.
3. No painel Layout, localize as configurações de Borda e Fundo.
    
    - Selecione o estilo de borda, a espessura e a cor desejada.
    - Selecione a cor de fundo e a opacidade desejadas.
    
    ![Opção de formatação de layout de painel para borda e fundo.](/tableau/current/pt-br/public/desktop/pt-br/Img/formatting_dashboard_border_background.png)
    
    Para saber mais sobre o dimensionamento de objetos de painel e a criação de um painel profissional e refinado, consulte [Dimensionar e organizar seu painel.](https://help.tableau.com/v0.0/pro/desktop/pt-br/dashboards_organize_floatingandtiled.htm)