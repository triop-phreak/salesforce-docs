---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b80af88569627b81262b0983baeef91ade3553a225197da245f1880d66140476
title: "Etapa 7: Criar uma história para apresentar"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/guides/get-started-tutorial/get-started-tutorial-story.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-story.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d2f31fc3fd97c57e8432be2c3bedf6a5ef725c7c6942b0c20e10ac9a7315f89f
description: "Tutorial step 7: build a story to present your data discovery process."
---
[Pular para o conteúdo principal](#main-content)

# Etapa 7: Criar uma história para apresentar

Você quer compartilhar suas descobertas com uma equipe maior. Juntos, a sua equipe pode reavaliar as máquinas de venda na Carolina do Norte.

Em vez de precisar adivinhar em quais informações importantes sua equipe está interessada e incluí-las em uma apresentação, você decide criar uma história no Tableau. Dessa forma, você pode guiar os visualizadores pelo processo de descoberta de dados e tem a opção de explorar seus dados de forma interativa para responder a quaisquer perguntas que possam ser feitas durante a apresentação.

## Criar seu primeiro ponto de história

Histórias no Tableau são quase como apresentações de slides. Cada ponto da história é essencialmente um slide independente em uma apresentação. E, ao contrário de um painel, cada ponto da história pode mostrar a mesma visualização ou painel com um estado independente. Não sabe o que isso significa? Siga as instruções abaixo e tudo ficará claro.

Você começará a apresentação com uma visão geral.

1. Clique no botão **Nova história**.
![Ícone de Nova história](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_Story1.png)

Isso abre um espaço de trabalho em branco com a mensagem, “Arrastar uma planilha para cá”. Aqui você criará seu primeiro ponto de história.

Histórias em branco se parecem muito com painéis em branco. E, como um painel, você pode arrastar planilhas para apresentá-las. Em uma história, você também pode arrastar painéis para sua apresentação.

5. Do painel História à esquerda, arraste a planilha **Vendas no sul** para a sua exibição.
6. Adicione uma legenda, talvez "Vendas e lucro por ano", editando o texto na caixa cinza acima da planilha.
    
    ![Planilha de Vendas no Sul exibida em uma história](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_Story2.png)

Este ponto da história é uma maneira útil de apresentar os dados aos visualizadores.

Mas você quer contar uma história sobre a venda de máquinas na Carolina do Norte, então vamos nos concentrar nesses dados.

## Destacar vendas de máquinas

Para introduzir as máquinas, você pode aproveitar o filtro Subcategoria que acompanha o gráfico em barras Vendas no sul.

1. No painel **História**, em Novo ponto da história, clique em **Duplicar** para duplicar o primeiro ponto da história.
    
    Continue trabalhando de onde parou, mas saiba que seu primeiro ponto de história ficará exatamente como você o deixou. Nesse novo ponto da história, você pode alterar filtros e outras interatividades sem alterar o primeiro ponto da história ou a visualização subjacente.
2. Como você está contando uma história sobre máquinas, no filtro Subcategoria, desmarque a seleção **(Tudo)** e selecione **Máquinas**.
    
    Agora seus visualizadores poderão identificar rapidamente as vendas e o lucro das máquinas por ano.
3. Adicione uma legenda para destacar o que seus visualizadores estão vendo, por exemplo, "Vendas e lucros de máquinas por ano."
    
    ![Uma história que inclui a planilha Vendas no Sul e é filtrada por máquinas](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_Story4.png)
    
    Você levou com êxito o foco para as máquinas, mas percebeu que algo parece estranho: Nessa exibição, você não pode isolar qual Estado está contribuindo com a perda.
    
    Isso será abordado em seu próximo ponto da história ao apresentar seu mapa.
    
    Saiba mais: o que é essa minibarra de ferramentas ao lado da legenda de seu ponto da história?
    
    A barra de ferramentas História ![Ícones que aparecem quando você passa o mouse sobre as legendas dos pontos da história](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_story_toolbar.png) é mostrado pela legenda do ponto da história assim que você arrasta seu primeiro ponto da história para a tela e passa o mouse sobre a área do navegador. Use-a para reverter as alterações, aplicar atualizações a um ponto da história, excluir um ponto da história ou criar um novo ponto da história a partir do atual personalizado. Todas as opções ficam disponíveis após você alterar o ponto da história. Caso contrário, somente a opção de excluir é disponibilizada.

Verifique seu trabalho! Assista "Criar seu primeiro ponto de história" e "Destacar vendas de máquinas" em ação.

_Clique na imagem para reproduzi-la_  

**Observação**: os detalhes neste gif podem não corresponder exatamente ao que está na tela.

## Demonstrar suas ideias

O resultado final é que as máquinas na Carolina do Norte dão prejuízo para sua empresa. Você descobriu isso no painel que criou. Observar as vendas e os lucros gerais por ano não demonstra só isso, mas o lucro regional faz isso.

1. No painel **História**, selecione **Em branco** para adicionar um novo ponto da história em branco. Em seguida, arraste o seu painel **Vendas e lucros regionais** até a canvas.
    
    Isso dá aos visualizadores uma nova perspectiva a respeito de seus dados: O lucro negativo chama a atenção.

![Uma história que usa o painel Vendas regionais e Lucro](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_Story6.png)

3. Adicione uma legenda como, "Itens com desempenho ruim no Sul."

Para concentrar os resultados apenas para a Carolina do Norte, comece com um ponto de história duplicado.

1. Selecione **Duplicar** para criar outro ponto de história com seu painel Lucro regional.
2. Selecione **Carolina do Norte** no mapa e observe que o gráfico de barras é atualizado automaticamente.
3. Selecione Tudo no cartão de filtro Ano da data do pedido.
4. Adicione uma legenda como, “Lucro na Carolina do Norte, 2022-2025”.

Agora você poderá guiar os visualizadores pelas alterações de lucros por ano na Carolina do Norte. Para fazer isso, você criará quatro pontos de história:

1. Selecione **Duplicar** para iniciar seu Perfil regional concentrado na Carolina do Norte.
2. No filtro Ano da data do pedido, clique no botão de seta direita de modo que **2022** seja exibido.
3. Adicione uma legenda como, “Lucro na Carolina do Norte, 2022", e clique em **Duplicar**.
4. Repita as etapas 2 e 3 nos anos 2023, 2024 e 2025.

Agora os visualizadores terão uma ideia de quais produtos foram apresentados no mercado da Carolina do Norte, quando isso aconteceu e o nível ruim de desempenho deles.

Verifique seu trabalho! Assista "Demonstrar suas ideias" em ação.

_Clique na imagem para reproduzi-la_  

**Observação**: os detalhes neste gif podem não corresponder exatamente ao que está na tela.

## Toques finais

Neste ponto da história, que foca na data a partir de 2025, você descreverá suas descobertas. Vamos adicionar mais detalhes do que apenas uma legenda.

1. No painel esquerdo, selecione **Arrastar para adicionar texto** e arraste para a sua exibição.
2. Insira uma descrição do seu painel que enfatize o desempenho negativo das máquinas na Carolina do Norte, por exemplo, “Apresentar novamente as máquinas ao mercado da Carolina do Norte em 2025 resultou na perda significativa de dinheiro”.
    
    Para ilustrar, suponhamos que você possa focalizar Máquinas no gráfico de barras Sul durante a apresentação, para mostrar uma dica de ferramenta útil: a perda de quase USD$ 4.000.
    
    ![O painel Vendas regionais e Lucro com uma legenda de texto que diz “A introdução de máquinas no mercado da Carolina do Norte em 2021 resultou na perda de uma quantia significativa de dinheiro”.](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_Story9.png)

E, agora, no slide final, analisará os detalhes.

4. No painel História, clique em **Em branco**.
5. No painel História, arraste **Barra de gráficos de lucro negativo** até a visualização.
6. No cartão Filtro **Ano da data do pedido**, reduza a exibição para **2025** somente.
    
    Agora, você pode facilmente ver que a perda de lucros da máquina foi somente em Burlington, na Carolina do Norte.
7. Na exibição, clique com o botão direito do mouse na marca **Burlington** (a barra) e selecione **Anotar** > **Marca**.
8. Na caixa de diálogo Editar anotação exibida, exclua o texto do filtro e digite: “As máquinas geraram uma perda de quase USD$ 4.000 em 2025."
9. Clique em **OK**.
10. Na exibição, clique na anotação e arraste-a para ajustar onde ela aparece.
11. Coloque a legenda neste ponto da história: “Onde estamos perdendo lucros de máquinas na Carolina do Norte?"
12. Clique duas vezes na guia **História 1** e renomeie a sua história para "Melhorar os lucros no Sul".
13. Revise sua história selecionando **Janela** > **Modo de apresentação**.

Saiba mais: Redimensionar para caber.

O que essas barras de rolagem estão fazendo à direita ou na parte inferior do seu ponto de história do painel durante o modo de apresentação?

![Uma história com barras de rolagem horizontais e verticais](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_Story7.png)

Parece que seu painel não se encaixa bem na apresentação. Isso é irritante. Pressione a tecla **Esc** para sair de sua apresentação e selecione a planilha **Lucro e vendas regionais** na parte inferior da pasta de trabalho.

No painel à esquerda, em **Painel**, altere a seleção suspensa de **Tamanho** para **Ajuste para melhorar os lucros no sul**. Isso redimensionará seu painel automaticamente para apresentar a visualização ideal da história.

![O menu Painel de controle usado para alterar o tamanho do seu painel](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_Story10.png)

Selecione **Ajustar para melhorar os lucros no sul** e volte ao modo de Apresentação. Seu painel está ajustado corretamente.

Verifique seu trabalho! Assista "Toques finais" em ação.

_Clique na imagem para reproduzi-la_  

**Observação**: os detalhes neste gif podem não corresponder exatamente ao que está na tela.

## Depois da apresentação

Sua apresentação foi muito bem. A equipe está convencida de que há trabalho a ser feito para aumentar os lucros em Burlington, na Carolina do Norte. E eles querem saber porque o desempenho das máquinas foi tão ruim. Sua chefe está encantada— não apenas você identificou uma forma de abordar os lucros negativos, mas também fez com que a equipe começasse a fazer perguntas sobre seus dados.

Para manter as lições frescas na memória, sua chefe pede que você envie por e-mail um documento para a equipe com suas descobertas. O bom é que você sabe como compartilhar suas visualizações com o Tableau Server e o Tableau Public.

Continuar para [Etapa 8: compartilhar suas descobertas](https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-share.htm).