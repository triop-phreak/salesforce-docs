---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f473cb1af9abff0e33504e396d4b732c1cb0e5a7fbfc158887559c12266d1761
title: Renovar a marca de um painel
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/formatting_rebrand.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/formatting_rebrand.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 09c44f91f20cd263aed0447ad308741069d871daf178bcc2bab69c767bf080fa
description: Rebrand a dashboard by changing fonts, mark colors, tooltips, and adding a logo.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Renovar a marca de um painel

Tableau Desktop cria práticas recomendadas de análise visual nas configurações de formato padrão, para que as suas visualizações fiquem excelentes desde o começo.Porém, talvez deseje alterar as configurações de formatação de um painel, por exemplo, para alinhá-las à marca da sua empresa.

Esta seção mostra o passo a passo do processo de renovação da marca de um painel para uma empresa fictícia chamada Citywide Bike Share.A marca inclui a cor turquesa, laranja e cinza e a fonte Century Gothic.A aparência geral é leve e organizada e, claro, tem tudo a ver com bicicletas!

<table style="width: 100%;"><tbody><tr><th style="text-align: left;">Antes</th><th style="text-align: left;">Depois</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/formatting_rebrand_before.png" alt="Um mapa, gráficos de barras e um gráfico de linhas ilustrando o comportamento dos clientes do serviço de compartilhamento de bicicletas de Chicago."></td><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/formatting_rebrand_after.png" alt="Uma caixa de diálogo para editar marcas de verificação maiores e menores."></td></tr></tbody></table>

## Alterar as fontes e a cor das fontes dos seus títulos

As fontes e as cores são geralmente uma parte importante da marca de uma empresa.A maneira mais rápida de fazer uma alteração em grande escala em todos os títulos o seu painel é alterá-los no nível da pasta de trabalho.Uma pasta de trabalho é o maior contêiner possível para configurações de formatação.

1. Clique em Formatar > Pasta de trabalho.
2. Faça as alterações em Fontes, no painel Formatar pasta de trabalho.
    
    Aqui, alteramos a fonte para Century Gothic e a cor da fonte para turquesa.Escolhemos alterar todos os títulos na pasta de trabalho, mas também é possível alterar a aparência dos títulos individualmente.
    
    ![Um mapa reformatado, gráficos de barras e um gráfico de linhas ilustrando o comportamento dos clientes do serviço de compartilhamento de bicicletas de Chicago.](/tableau/current/pt-br/public/desktop/pt-br/Img/formatting_rebrand1.png)
    
    Se a fonte que deseja usar não existe no padrão do Tableau, é possível adicioná-la.Consulte [Usar fontes personalizadas](https://help.tableau.com/current/public/desktop/pt-br/formatting_create_custom_fonts.htm) para obter detalhes.

## Alterar as cores das marcas

As marcas representam os dados em uma exibição.Neste cenário de renovação de marcas, elas mostram os locais de compartilhamento de bicicletas.A alteração das cores de uma marca é outra maneira de divulgá-la da sua empresa ao seu público.Para determinados tipos de marcas, também é possível adicionar e formatar halos, que consistem em um anel colorido ao redor da marca.

1. Vá para uma exibição no seu painel e clique em Ir para planilha no menu de atalho da exibição.
2. Na exibição, clique em Cor no cartão Marcas.
3. Faça a sua nova seleção de cor.
    
    Aqui, alteramos as marcas no mapa de Chicago Ride Share para cinza com halo turquesa:
    
    ![Um mapa reformatado, gráficos de barras e um gráfico de linhas ilustrando o comportamento dos clientes do serviço de compartilhamento de bicicletas de Chicago.](/tableau/current/pt-br/public/desktop/pt-br/Img/formatting_rebrand2.png)
4. Repita as etapas acima para cada exibição no seu painel.

Se a cor que deseja usar não estiver disponível, você pode criar sua própria paleta personalizada.Consulte [Criar paletas de cores personalizadas](https://help.tableau.com/current/public/desktop/pt-br/formatting_create_custom_colors.htm) para obter os detalhes.Por exemplo, aqui alteramos as cores no gráfico de barras ao criarmos uma paleta divergente personalizada.

![Um mapa reformatado, gráficos de barras e um gráfico de linhas ilustrando o comportamento dos clientes do serviço de compartilhamento de bicicletas de Chicago, mostrando a caixa de diálogo com cores divergentes.](/tableau/current/pt-br/public/desktop/pt-br/Img/formatting_rebrand3.png)

Agora, com algumas alterações nas fontes e cores de marcas, o processo de criação de marca do painel já toma forma.

![Um mapa reformatado, gráficos de barras e um gráfico de linhas ilustrando o comportamento dos clientes do serviço de compartilhamento de bicicletas de Chicago.](/tableau/current/pt-br/public/desktop/pt-br/Img/formatting_rebrand4.png)

## Personalizar as suas dicas de ferramenta

As dicas de ferramenta aparecem ao focalizar o ponteiro do mouse sobre uma marca.Por padrão, as dicas de ferramenta aparecem na maioria das exibições.Elas são uma excelente maneira de reforçar a sua marca e contar uma história de sucesso.

Veja a seguir a aparência padrão das dicas de ferramenta de mapa:

![Um mapa reformatado e uma dica de ferramenta com um esquema de cores diferente aplicado.](/tableau/current/pt-br/public/desktop/pt-br/Img/formatting_rebrand6.png)

1. Vá para a planilha da exibição e clique em Planilha > Dica de ferramenta.
2. Confirme se a dica de ferramenta tem os detalhes que deseja exibir.Você pode alterar as fontes, a ordem, o texto, o alinhamento e a cor.
    
    Para este cenário de renovação de marca, reduzimos o número de itens exibidos na barra de ferramenta, para que os usuários visualizem melhor o que lhes interessa. Também fizemos um novo texto de alguns itens e adicionamos a cor laranja como uma cor de contraste apropriada para a marca:
    
    ![Duas caixas de diálogo Editar dica de ferramenta formatadas de forma diferente.](/tableau/current/pt-br/public/desktop/pt-br/Img/formatting_rebrand5.png)
    
    Veja a seguir a aparência atual das dicas de ferramenta do mapa:
    
    ![Um mapa reformatado e uma dica de ferramenta com um esquema de cores diferente aplicado.](/tableau/current/pt-br/public/desktop/pt-br/Img/formatting_rebrand7.png)

## Adicionar uma imagem ou logotipo

Adicionar suas próprias imagens também pode ser uma maneira de colocar a marca da sua empresa em uma pasta de trabalho.Por exemplo, importe um logotipo e o posicione na parte superior do seu painel, em vez de exibir o título padrão do painel.

Para remover o título e adicionar uma imagem:

1. Em Painel, desmarque a caixa de seleção Mostrar título do painel, no canto inferior esquerdo, para deixar de exibi-lo .
    
    ![Painel de objetos com a opção Mostrar título do painel desmarcada.](/tableau/current/pt-br/public/desktop/pt-br/Img/formatting_rebrand10.png)
2. Arraste o objeto Imagem até a área em que deseja exibir o seu logotipo.Talvez também seja necessário ajustar ou remover outros objetos do painel.
    
    ![Arraste uma imagem para um painel.](/tableau/current/pt-br/public/desktop/pt-br/Img/formatting_rebrand13.gif)  
    Clique na imagem para reproduzi-la.
    
    Veja a seguir a nossa pasta de trabalho final com a marca renovada:
    
    ![Um mapa reformatado, gráficos de barras e um gráfico de linhas ilustrando o comportamento dos clientes do serviço de compartilhamento de bicicletas de Chicago.](/tableau/current/pt-br/public/desktop/pt-br/Img/formatting_rebrand14.png)