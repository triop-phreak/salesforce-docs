---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bfb1241f5430122d8281254734d07c4f3221df39e48bb87ef90bcebd13b8f686
title: Criar visualizações com tecnologias assistivas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/accessible_viz_authoring.md
canonical_url: https://help.tableau.com/current/online/pt-br/accessible_viz_authoring.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f773d4a549288872126afb014b93f58cee6a6ecf7f7f5d630563b0eed6cde792
description: Author and edit Tableau visualizations using only a keyboard with assistive technologies and screen readers.
---
[Pular para o conteúdo principal](#main-content)

# Criar visualizações com tecnologias assistivas

A partir do Tableau 2026.1, você pode criar e editar visualizações no Tableau Cloud e no Tableau Public usando apenas um teclado. Essa funcionalidade somente com teclado permite que os usuários criem conteúdo sem mouse, oferecendo uma experiência consistente para quem usa leitores de tela ou prefere a navegação pelo teclado. O Tableau fornece anúncios à medida que você navega, garantindo que você entenda qual parte da interface está em foco.

## Criar uma exibição usando seu teclado

Navegue pelo painel Dados, adicione campos à visualização e reorganize itens nas divisórias usando atalhos de teclado padrão.

### Adicionar campos à planilha no painel Dados

1. Use a tecla Tab para mover o foco para o painel Dados.
2. Use as teclas de Seta para cima e Seta para baixo para percorrer a lista de campos.
3. Para selecionar ou cancelar a seleção de um campo, pressione a Barra de espaços. Para selecionar um campo e abrir seu menu de contexto, pressione Enter.

O uso do menu de contexto permite posicionar o campo exatamente onde você pretende na visualização.

1. No menu de contexto, selecione Adicionar a no menu.
2. Use as teclas de Seta para selecionar o local onde deseja colocar o campo. À medida que você percorre os locais, um indicador de foco laranja aparece nas áreas de destino, como na divisória Colunas ou no cartão Páginas.
3. Pressione a Barra de espaços para soltar o item no local especificado. O Tableau adiciona o campo à exibição e atualiza a visualização imediatamente.

Quando o campo é solto no local especificado, o foco retorna ao painel Dados.

Se quiser cancelar uma ação ou fechar o menu de contexto sem fazer uma seleção, pressione Esc. Isso retornará o foco para o campo no painel Dados.

Você também pode criar uma visualização usando o teclado interagindo com o painel Mostre-me. Para saber mais sobre como criar uma exibição com Mostre-me, consulte [Usar Mostre-me para iniciar uma exibição](https://help.tableau.com/current/pro/desktop/pt-br/buildauto_showme.htm).

### Configurar opções para os cartões Filtros e Marcas

Ao soltar um campo no cartão Filtros ou Marcas, é necessário concluir mais algumas etapas.

#### Para o cartão Filtros:

1. Solte o campo no cartão Filtros. A caixa de diálogo de configuração do filtro é aberta.
2. Use a tecla Tab para se mover entre as seções da caixa de diálogo do filtro (por exemplo, Geral ou Condição).
3. Pressione Enter para abrir uma seção ou uma lista de opções.
4. Navegue pelas opções disponíveis usando as teclas Seta.
5. Pressione Enter novamente para selecionar os itens que deseja filtrar.
6. Após a configuração do filtro, pressione Tab até alcançar o botão de ação desejado (por exemplo, Redefinir, Aplicar, Cancelar ou OK).
7. Pressione Enter para confirmar sua escolha. O filtro é salvo e a caixa de diálogo é fechada automaticamente.

#### Para o cartão Marcas:

1. Solte o campo desejado no cartão Marcas.
2. Use as teclas de Seta para selecionar a propriedade visual específica para codificação (por exemplo, Cor, Tamanho, Rótulo).
3. Pressione a Barra de espaços para colocar o campo na caixa de codificação.

##### Para definir as configurações de um campo existente no cartão Marcas:

1. Verifique se o cartão ou campo relevante está em foco e, em seguida, pressione Enter para abrir o menu de contexto para obter mais opções de visualização.
2. Use a tecla Tab para se mover pelas várias configurações no menu (por exemplo, no cartão Cor, navegue por Editar cores, Opacidade, Borda e Halo).
3. Com a configuração em foco, ajuste o valor usando as teclas de Seta. Por exemplo, com Opacidade em foco, use as teclas de Seta para esquerda ou Seta para baixo para diminuir a opacidade e as teclas de Seta para direitaou Seta para cima para aumentá-la.

### Interagir com campos na visualização com um teclado

Um campo inserido em uma visualização é frequentemente chamado de “pill”. Você pode movê-lo para um local diferente, copiá-lo para um local diferente e removê-lo da visualização, mas os atalhos do teclado são ligeiramente diferentes.

1. Use a tecla Tab para percorrer a planilha até que o campo com o qual você gostaria de interagir esteja em foco.
2. Pressione Enter para abrir o menu de contexto do campo.
3. Use as teclas de Seta para navegar até a próxima ação, como Mover para ou Copiar para e pressione Enter novamente.
4. Se você estiver movendo ou copiando o campo, use as teclas de Seta para selecionar o local onde deseja colocar o campo. À medida que você percorre os locais, um indicador de foco laranja aparece nas áreas de destino.
5. Pressione a Barra de espaços para mover ou copiar o item para o novo local.
6. Se estiver removendo um campo da visualização, use as teclas de Seta para navegar até Remover e pressione Enter.

O foco é mantido. Por exemplo, se você copiou um campo para a divisória Linhas, o foco permanece na divisória Linhas.

## Controles de teclado para criação

### Pressionamentos de teclas de criação de visualizações

Use estes controles de teclado para criar visualizações sem um mouse.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Ação</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Pressionamentos de teclas</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mover o foco para a frente por meio dos elementos de visualização</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Tab</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mover o foco para trás por meio dos elementos de visualização</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Shift + Tab</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Selecionar e abrir um menu de contexto</p><p>Expandir ou recolher um cartão</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Enter </span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Menu de contexto Abrir</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Enter </span>ou <span class="uicontrol">Shift + F10</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Selecionar ou cancelar a seleção de um item no esquema</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Barra de espaços</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mover o campo para a esquerda</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Ctrl + Seta para esquerda</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mover o campo para a direita</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Ctrl + Seta para direita</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Cancelar a ação e retornar ao último local</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><span class="uicontrol">Esc</span></td></tr></tbody></table>

### Pressionamentos de teclas de arrastar e soltar

Use estes controles de teclado para arrastar e soltar itens sem um mouse.

| Ação | Pressionamentos de teclas |
| --- | --- |
| Entrar no modo de arrastar e soltar | Pressionar Enter em um destino (por exemplo, Colunas) por meio do menu de contexto |
| Avançar | Seta para direita ou Seta para baixo |
| Retroceder | Seta para esquerda ou Seta para cima |
| Soltar item | Barra de espaços |
| Cancelar | Esc |

### Passo a passo: adicionar um campo à planilha usando um teclado em três etapas

**Etapa um:** no painel Dados, use as teclas de Seta para navegar até um campo e, em seguida, pressione Enter para selecioná-lo e abrir o menu de contexto.  
![O painel Dados do Tableau com uma dimensão chamada Gênero selecionada.](/tableau/current/pt-br/online/pt-br/Img/accessible_authoring_step1.png)  

**Etapa dois:** navegue pelas opções usando as teclas de Seta e pressione Enter. Por exemplo, mova a seleção para Adicionar a e pressione Enter.  
  
![O painel Dados do Tableau com Gênero selecionado. O menu de contexto de Gênero é aberto e o foco está em “Planilha (automaticamente)”.](/tableau/current/pt-br/online/pt-br/Img/accessible_authoring_step2.png)

**Etapa três**: use as teclas de Seta para navegar até o local desejado para o campo, como Planilha (automaticamente) e, em seguida, pressione Enter.  
  
![O espaço de trabalho do Tableau, onde agora uma tabela é criada após seguir as etapas para criar uma visualização.](/tableau/current/pt-br/online/pt-br/Img/accessible_authoring_step3.png)

O Tableau cria automaticamente uma visualização com o campo, soltando no local mais lógico com base no tipo de dados e na exibição atual.

## Criar um Painel usando seu teclado

É possível adicionar e remover planilhas do painel, navegar pelo painel e acessar menus de contexto em um painel. Tudo usando atalhos de teclado padrão.

### Como funciona o foco do teclado no painel

Tab e Shift+Tab alternam entre as principais regiões do painel na ordem de leitura:

1. Barra de ferramentas
2. Painel esquerdo (painel Dados, painel Análise ou a guia Painel)
3. Canvas do painel, ou em uma planilha, as divisórias e o cartão Marcas
4. Guias de planilhas

Cada região principal funciona como uma única parada de tabulação. Quando o foco estiver em uma região, navegue por suas opções, como botões da barra de ferramentas, usando as teclas de seta. Pressionar Enter ou a barra de espaço ativará ou selecionará a opção destacada, enquanto pressionar Esc permite voltar ao nível de navegação anterior.

### Selecionar e explorar zonas em um painel

Cada item em um painel, como planilha, filtro, legenda ou contêiner, é uma zona. Os controles de zona aparecem somente depois de selecionar a zona.

1. Pressione Tab para mover o foco para uma zona. As zonas são acessadas na ordem de layout, com contêineres antes dos itens dentro deles.
2. Pressione a Barra de espaços para selecionar a zona. O botão do menu de zona e a alça de arrastar aparecem.
3. Pressione Tab para mover da zona para a alça de arrastar e, em seguida, para o botão do menu da zona. Use as setas para se mover entre os botões do menu de zona.
4. Pressione Enter para entrar na zona e trabalhar com seu conteúdo, como um controle de filtro. Use as teclas de seta para se mover dentro dela.
5. Pressione Esc para sair do conteúdo da zona. Pressione Esc novamente para cancelar a seleção da zona.
6. Para abrir o menu de contexto da zona a partir da zona, pressione Ctrl+Enter.

### Adicionar uma planilha ou objeto a um painel

1. No painel esquerdo, use as teclas de seta para navegar até uma planilha ou objeto de painel e pressione Enter para abrir seu menu.
2. Use as setas Para cima e Para baixo para navegar até e, em seguida, selecionar Adicionar a e pressione Enter.
3. Escolha um destino:
    
    Painel (automaticamente) coloca o item usando o posicionamento automático do Tableau.
    
    Zonas lado a lado do painel colocam a planilha em um destino específico que você escolher.
4. Se escolheu um destino específico, use as teclas de seta para se mover entre as posições válidas para soltar. Esquerda ou Para cima move para trás, e Direita ou Para baixo move para frente. O movimento não entra em loop, e o Tableau alerta ao alcançar a posição inicial ou final.
5. Pressione Barra de espaços ou Enter para soltar, ou pressione Esc para cancelar.

Conforme você se move, o Tableau anuncia cada posição, por exemplo: “B3 para C5. Dentro do contêiner vertical. À esquerda do gráfico de vendas. Acima da tabela de lucro.” A posição é uma célula em uma grade de 26 × 26 sobre o painel. Após soltar, o Tableau anuncia quaisquer legendas ou controles relacionados adicionados, como “Controle de filtro de Modo de envio adicionado para eixo duplo”.

O foco retorna ao item de onde você arrastou, ou ao item que moveu, após soltar ou cancelar.

### Pressionamentos de teclas na criação do Painel

| Ação | Pressionamentos de teclas |
| --- | --- |
| Mover entre regiões, zonas, alça de arrastar e menu de zona | Tab ou Shift+Tab |
| Selecionar ou cancelar a seleção de uma zona; ativar o botão em foco | Barra de espaço |
| Mova para o conteúdo da zona; ative o botão em foco | Enter |
| Deixe o conteúdo da zona e, em seguida, cancele a seleção da zona | Esc |
| Mover-se dentro do conteúdo da zona ou entre botões do menu da zona | Teclas de seta |
| Abrir o menu de contexto da zona | Ctrl+Enter |

### Passo a passo: adicionar uma planilha a um painel usando um teclado em três etapas

**Etapa um:** no painel Dados, use as teclas de seta para navegar até uma planilha e, em seguida, pressione Enter para selecioná-la e abrir o menu de contexto.  
  
![Uma interface de painel exibindo um menu de contexto da planilha.](/tableau/current/pt-br/online/pt-br/Img/dashboard_auth_step1_489x314.png)

**Etapa dois**: navegue até Adicionar a usando as teclas de seta e pressione Enter.  
  
![Uma interface de painel exibindo opções expandidas de posicionamento de zona automática e em bloco.](/tableau/current/pt-br/online/pt-br/Img/dashboard_auth_step2_489x288.png)

**Etapa três**: selecione um posicionamento de destino, como Painel (automaticamente) com as teclas de seta e, em seguida, pressione Enter.  
  
![Um painel com uma planilha agora exibida nele.](/tableau/current/pt-br/online/pt-br/Img/dashboard_auth_step3_494x339.png)

O Tableau adiciona automaticamente a planilha ao painel, soltando-a no local mais lógico.