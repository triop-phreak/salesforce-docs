---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6e24427e3dd48b889ab7b9adf1254b0be9b2f3bf7ae0c5dfcfa1cef4cdd4d4b4
title: Acessibilidade do teclado para o Tableau na Web
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/access_keyboard_navigation.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/access_keyboard_navigation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7a5d3058e91d0156d0565019e6013c557c762e2ca055d7377f62e67eee15c33b
description: Reference of keyboard shortcuts and WAI-ARIA navigation patterns for interacting with web-rendered Tableau views.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Acessibilidade do teclado para o Tableau na Web

## Criar exibições e painéis

Os usuários podem criar e interagir com visualizações e painéis no Tableau Cloud ou no Tableau Server usando os padrões WAI-ARIA amplamente aceitos para navegação via teclado.

### Pressionamentos de teclas de criação de visualizações

Use estes controles de teclado para criar visualizações sem um mouse.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Ação</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Pressionamentos de teclas</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mover o foco para a frente por meio dos elementos de visualização</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Tab</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mover o foco para trás por meio dos elementos de visualização</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Shift + Tab</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Selecionar e abrir um menu de contexto</p><p>Expandir ou recolher um cartão</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Enter</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Menu de contexto Abrir</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Enter </span>ou <span class="uicontrol">Shift + F10</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Selecionar ou cancelar a seleção de um item no esquema</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Barra de espaço</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mover o campo para a esquerda</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Ctrl + Seta para esquerda</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mover o campo para a direita</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Ctrl + Seta para direita</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Cancelar a ação e retornar ao último local</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><span class="uicontrol">Esc</span></td></tr></tbody></table>

### Pressionamentos de teclas de arrastar e soltar

Use estes controles de teclado para arrastar e soltar itens sem um mouse.

| Ação | Pressionamentos de teclas |
| --- | --- |
| Entrar no modo de arrastar e soltar | Pressionar Enter em um destino (por exemplo, Colunas) por meio do menu de contexto |
| Avançar | Seta para direita ou Seta para baixo |
| Retroceder | Seta para esquerda ou Seta para cima |
| Soltar item | Barra de espaço |
| Cancelar | Esc |

### Pressionamentos de teclas na criação de painéis

Use estes controles do teclado para adicionar e remover planilhas do painel, navegar pelo painel e acessar menus de contexto em um painel.

| Ação | Pressionamentos de teclas |
| --- | --- |
| Mover entre regiões, zonas, alça de arrastar e menu de zona | Tab ou Shift+Tab |
| Selecionar ou cancelar a seleção de uma zona; ativar o botão em foco | Barra de espaço |
| Mova para o conteúdo da zona; ative o botão em foco | Enter |
| Deixe o conteúdo da zona e, em seguida, cancele a seleção da zona | Esc |
| Mover-se dentro do conteúdo da zona ou entre botões do menu da zona | Teclas de seta |
| Abrir o menu de contexto da zona | Ctrl+Enter |

## Interagir com exibições

Os usuários que enviaram um link para uma visualização em conformidade com as WCAG no Tableau Cloud ou no Tableau Server podem interagir usando os padrões WAI-ARIA com suporte comum para navegação via teclado.A seguinte navegação via teclado também se aplica a exibições inseridas.

### Todos os componentes

| O que fazer | Pressionamentos de teclas |
| --- | --- |
| Mover o foco para o próximo componente de navegação | Tab |
| Mover o foco para o componente de navegação anterior | Shift+Tab |
| Ativação de botão | Barra de espaço ou Enter |

### Painel de navegação e barra de ferramentas

Para ignorar o painel de navegação e a barra de ferramentas, selecione Pular para o conteúdo.

| O que fazer | Pressionamentos de teclas |
| --- | --- |
| Mover o foco para o próximo componente em um painel de navegação | Tab |
| Mover o foco para o próximo item na dica de ferramentas | Direita |
| Mover o foco para o item anterior na dica de ferramentas | Esquerda |
| Ativar o botão da barra de ferramentas selecionado | Enter |
| Sair da janela do botão da barra de ferramentas | Esc |
| Em uma janela do botão da barra de ferramentas, mover o foco entre os componentes | Tab |
| Em uma janela do botão da barra de ferramentas, mover o foco para menus suspensos | Teclas de seta |
| Selecionar um novo item de menu nos menus suspensos | Enter |
| Mover o foco entre pessoas ou grupos em uma caixa de seleção de usuários | Para cima/para baixo |
| Excluir ou remover adições em uma janela de barra de ferramentas selecionada | Excluir |

### Janela da barra de ferramentas de exibições personalizadas

| O que fazer | Pressionamentos de teclas |
| --- | --- |
| Renomear exibição personalizada | Ctrl+R |
| Definir exibição personalizada padrão | Ctrl+D |
| Tornar visível para os outros ativar/desativar | Ctrl+P |
| Excluir exibição personalizada selecionada | Windows: Delete  
Mac OS: Fn+Delete |

### Painel de comentários

| O que fazer | Pressionamentos de teclas |
| --- | --- |
| Aplique os instantâneos de comentário à exibição | Enter ou barra de espaço |
| Excluir comentário | Excluir ou Backspace |

### Guias de planilhas

| O que fazer | Pressionamentos de teclas |
| --- | --- |
| Mover o foco para o anterior | Para a esquerda/Para cima |
| Mover o foco para o próximo | Para a direita/Para Baixo |
| Acessar a guia em foco | Enter |

### Legendas

<table class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>O que fazer</th><th>Pressionamentos de teclas</th></tr></thead><tbody><tr><td>Mover o foco para o anterior</td><td>Para cima</td></tr><tr><td>Mover o foco para o próximo</td><td>Para baixo</td></tr><tr><td>(Coluna única) mover o foco para o anterior, (Várias colunas) mover o foco para a esquerda</td><td>Esquerda</td></tr><tr><td>(Coluna única) mover o foco para o próximo, (Várias colunas) mover o foco para a direita</td><td>Direita</td></tr><tr><td>Mover o foco para o primeiro item</td><td>Página inicial</td></tr><tr><td>Mover o foco para o último item</td><td>Término</td></tr><tr><td>Alternar seleção de item</td><td>Barra de espaço</td></tr><tr><td><p>Ativar e desativar destaque</p><p class="note"><b>Observação</b>: este é o equivalente para teclado da opção <span class="uicontrol">Destacar itens selecionados</span>.</p></td><td>Enter</td></tr><tr><td><p>Desmarcar todas as seleções de item</p><p class="note"><b>Observação</b>: para exibir o texto do item de legenda com mais contraste, selecione itens de legenda individuais e, então, alterne ou desative o destaque</p></td><td>Esc</td></tr></tbody></table>

### Filtros

| O que fazer | Pressionamentos de teclas |
| --- | --- |
| Mover o foco para o item anterior | Para a esquerda/Para cima |
| Mover o foco para o próximo item | Para a direita/Para Baixo |
| Mover o foco para o primeiro item | Página inicial |
| Mover o foco para o último item | Término |
| Alternar seleção (marcar/desmarcar caixas de seleção, selecionar/desmarcar botões de opção) | Barra de espaço |
| Aplicar alterações, se os botões Cancelar ou Aplicar estiverem disponíveis | Enter |
| Reverter as alterações para a configuração padrão | Esc |

### Pesquisa e controles de filtro

| O que fazer | Pressionamentos de teclas |
| --- | --- |
| Mover o foco do item de filtro para botões de controle de filtro (pesquisa, Valor único (lista)/Vários valores (lista), Valor único (lista suspensa)/Vários valores (lista suspensa), Incluir/Excluir valores).Pressionar Barra de espaços para selecionar um botão. | Shift+Tab |
| Mover o foco para no menu suspenso | Teclas de seta |
| Escolher um item de menu | Enter |
| Pressionar no botão Pesquisar e inserir o termo de pesquisa | Barra de espaço |
| Pressione para limpar a entrada de pesquisa.Pressione Esc novamente para fechar Pesquisar. | Esc |

### Controles de parâmetro

#### Valor único (lista)

| O que fazer | Pressionamentos de teclas |
| --- | --- |
| Mover o foco para o item anterior | Para a esquerda/Para cima |
| Mover o foco para o próximo item | Para a direita/Para Baixo |
| Confirmar o valor do parâmetro de seleção e atualização | Barra de espaço |

#### Valor único (lista suspensa)

<table class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>O que fazer</th><th>Pressionamentos de teclas</th></tr></thead><tbody><tr><td><p>Lista suspensa recolhida: mova o foco para o item anterior e confirme o valor,</p><p>Lista suspensa aberta: mova o foco para o item anterior e confirme o valor; não confirma o valor</p></td><td>Para cima</td></tr><tr><td><p>Lista suspensa recolhida: mova o foco para o próximo item e confirme o valor,</p><p>Lista suspensa aberta: mova o foco para o próximo item e confirme o valor; não confirma o valor</p></td><td>Para baixo</td></tr><tr><td><p>Lista suspensa recolhida: lista de domínios abertos ou fechados,</p><p>Lista suspensa aberta: confirme a seleção do item focado</p></td><td>Barra de espaço</td></tr><tr><td>Lista suspensa aberta: recolha a lista de domínios sem fazer uma seleção</td><td>Esc</td></tr></tbody></table>

#### Controle deslizante

| O que fazer | Pressionamentos de teclas |
| --- | --- |
| Veja o item anterior no domínio e confirme | Para a esquerda/Para cima |
| Veja o próximo item no domínio e confirme | Para a direita/Para Baixo |

### Janela Visualizar dados

**Observação:** os atalhos de teclado Exibir dados estão disponíveis no Tableau Cloud, Tableau Server e Tableau Desktop.

<table class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>O que fazer</th><th>Pressionamentos de teclas</th></tr></thead><tbody><tr><td>Mover o foco para uma visualização (viz)</td><td>Em um painel ou pasta de trabalho, pressione Enter</td></tr><tr><td><p>Com uma visualização em foco, abra a janela <span class="uicontrol">Exibir dados</span></p><p class="note"><b>Observação</b>: o leitor de tela que você está usando talvez precise de uma combinação de teclas modificadoras (Shift, Ctrl, Alt, Cmd) com Enter.Consulte a documentação do leitor de tela.</p></td><td>Shift+Enter</td></tr><tr><td>Mover o foco para qualquer célula dentro da grade de dados</td><td>Teclas de seta</td></tr><tr><td>Interagir com células em uma grade</td><td>Use as teclas de seta para navegar até a célula.Pressione Enter para focar em um elemento dentro de uma célula.Em seguida, interaja com o elemento usando a navegação via teclado, como Enter ou Espaço.Para retornar ao modo de navegação, pressione Esc.</td></tr><tr><td>Mover uma coluna</td><td>Dentro da grade de dados, use as teclas de seta para mover o foco para uma célula na coluna desejada.Pressione Enter, use a tecla de seta para baixo para selecionar <span class="uicontrol">Mover para a esquerda</span> ou <span class="uicontrol">Mover para a direita</span> e pressione Enter.</td></tr><tr><td>Coluna Classificar por</td><td>Dentro da grade de dados, use as teclas de seta para mover o foco para uma célula na coluna desejada.Pressione Enter, use a tecla de seta para baixo para selecionar <span class="uicontrol">Classificar em ordem crescente</span> ou <span class="uicontrol">Classificar em ordem decrescente</span> e pressione Enter.</td></tr><tr><td>Remover uma coluna</td><td>Dentro da grade de dados, use as teclas de seta para mover o foco para uma célula na coluna desejada.Pressione Enter, use a tecla de seta para baixo para selecionar <span class="uicontrol">Remover</span> e pressione Enter.</td></tr><tr><td>Mover o foco para outra tabela de dados</td><td>Pressione Tab para mover o foco para a guia <span class="uicontrol">Resumo</span>.Use a tecla de seta para baixo para mover o foco para a tabela de dados desejada no painel <span class="uicontrol">Guias</span> .</td></tr><tr><td>Editar número de linhas</td><td>Pressione Tab para mover o foco para o campo de contagem de linhas.Digite o número da linha desejada e pressione Enter.</td></tr><tr><td>Mostrar ou ocultar aliases</td><td>Pressione Tab para mover o foco para a guia <span class="uicontrol">Configurações</span>.Pressione Enter para mostrar aliases e pressione Enter novamente para ocultar aliases.</td></tr><tr><td>Adicionar ou remover campos</td><td>Pressione Tab para mover o foco para o botão <span class="uicontrol">Mostrar campos</span>.Pressione Enter para exibir uma lista de campos na fonte de dados.Use as teclas de seta para mover o foco para cada nome de campo.Pressione Enter para remover quaisquer campos indesejados da grade de dados.Para adicionar campos de volta à grade de dados, pressione Enter no campo desejado para selecioná-lo novamente.</td></tr><tr><td>Faça o download dos dados conforme são exibidos na janela <span class="uicontrol">Exibir dados</span></td><td>Pressione Tab para mover o foco para o botão <span class="uicontrol">Download</span> e pressione Enter.Um arquivo CSV contendo sua exibição personalizada dos downloads de dados em seu navegador.</td></tr><tr><td>Feche a janela <span class="uicontrol">Exibir dados</span></td><td>Windows: ALT+F4<br>Mac OS: Cmd+W</td></tr></tbody></table>

Na janela Exibir dados, existem várias paradas de tabulação que permitem personalizar os dados exibidos.

![Tabela de exemplo mostrada na janela Exibir dados com textos explicativos mostrando a sequência de paradas de tabulação](/tableau/current/pt-br/pro/desktop/pt-br/Img/access_viewdata_tabstops.png)

- **A** - Célula selecionada na grade de dados
- **B** - Painel de Tabulações, expandir/recolher
- **C** - Painel de Tabulações, seleção atual
- **D** - Campo de contagem de linhas
- **E** - Botão de Configurações
- **F** - Botão de Mostrar campos
- **G** - Botão de Download

### Cabeçalhos de visualização

<table class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>O que fazer</th><th>Pressionamentos de teclas</th></tr></thead><tbody><tr><td>Mover o foco para uma visualização (viz)</td><td>Em um painel ou pasta de trabalho, pressione Enter</td></tr><tr><td>Com uma visualização em foco, mova para os cabeçalhos esquerdo, superior, direito ou inferior</td><td>Teclas de seta</td></tr><tr><td>Navegar em um cabeçalho</td><td>Enter</td></tr><tr><td><p>Navegar em um cabeçalho ou cabeçalho aninhado</p></td><td>Teclas de seta</td></tr><tr><td>Ativar/desativar o destaque do cabeçalho</td><td>Barra de espaço</td></tr><tr><td>Sair de um cabeçalho</td><td>Esc</td></tr></tbody></table>

### Exemplo: acesse uma exibição no Tableau Cloud ou no Tableau Server.

Este exemplo mostra como acessar e interagir com uma exibição usando a navegação via teclado.

1. Pressione Tab para mover o foco para a visualização.
    
    **Observação:** o botão Pular para o conteúdo permite pular o painel de navegação e a barra de ferramentas.Para ir diretamente para a página de visualização, pressione Enter para selecionar Pular para o conteúdo .
    
    ![Botão Pular para o conteúdo](/tableau/current/pt-br/pro/desktop/pt-br/Img/Skip_to_content.png)
    
    **Observação:** em uma pasta de trabalho com várias guias de planilha, pressione Tab para mover o foco para o painel Tabulações e use as teclas de seta para mover o foco entre as guias.Em seguida, pressione Enter ou a barra de espaço para abrir uma planilha específica.
    
    ![Borda azul ao redor de uma visualização indicando que o foco está na visualização](/tableau/current/pt-br/pro/desktop/pt-br/Img/access_vizfocus.png)
    
    Essa imagem mostra a área de visualização em uma planilha.Uma borda azul indica o foco.
2. Navegue para os filtros e as legendas na exibição ao pressionar Tab.
    
    Para alterar a configuração de um filtro, pressione Tab para mover o foco para o filtro e, depois, pressione as setas para se mover entre os itens.
    
    - Pressione a barra de espaço para alternar as seleções de item.
    - Para os filtros suspensos - Pressione Enter para aplicar mudanças de filtro.Pressione Esc para reverter as mudanças das configurações padrão.
    
    Para destacar os itens de legenda, pressione Tab para mover o foco para a legenda e, depois, pressione as setas para se mover entre os itens.
    
    - Pressione a barra de espaço para alternar as seleções de item.
        
        **Observação**: para exibir o texto do item de legenda com mais contraste, selecione itens de legenda individuais e, então, alterne ou desative o destaque
    - Pressione Enter para destacar os itens de legenda selecionados na exibição.Pressione Enter novamente para desativar o destaque.
    - Pressione Esc para desmarcar todas as seleções de item.
    
    Consulte a tabela de teclas no início deste artigo para obter a lista de opções de teclas para legendas e filtros.
3. Para acessar os dados subjacentes que podem ser lidos pelo leitor de tela, separe o foco na área de visualização e pressione Enter.
    
    **Observação**: o leitor de tela talvez precise de uma combinação de teclas modificadoras (Shift, Ctrl, Alt, Cmd) com Enter.Consulte a documentação do leitor de tela para obter detalhes.
    
    ![Borda azul ao redor de uma visualização indicando que o foco está na visualização](/tableau/current/pt-br/pro/desktop/pt-br/Img/access_viewfocus.png)
    
    A janela **Visualizar dados** é aberta em uma nova janela do navegador.
    
    ![Tabela de exemplo mostrada na guia Resumo da janela Exibir dados](/tableau/current/pt-br/pro/desktop/pt-br/Img/access_viewdata_summary.png)
    
    Na janela Exibir Dados, a primeira célula da grade de dados está em foco.Use as teclas de seta para mover o foco para qualquer célula dentro da grade de dados.
    
    Com uma célula em foco, pressione Enter para abrir o menu de contexto para mover, classificar ou remover uma coluna.
    
    ![Tabela de exemplo mostrada na guia Resumo da janela Exibir dados com o menu de contexto exibido](/tableau/current/pt-br/pro/desktop/pt-br/Img/access_viewdata_columncontext.png)
    
    Para mover o foco para o painel Tabulações, pressione Tab.Pressione Enter para expandir ou recolher o painel.
    
    Para alterar os dados mostrados na tabela, pressione Tab para mover o foco no painel Tabulações.Use as teclas de seta para mover o foco para uma tabela de dados específica e pressione Enter.
    
    Pressione Tab para mover o foco para o campo de contagem de linhas.Para editar a contagem de linhas, digite o número da linha desejada e pressione Enter.
    
    Pressione Tab para mover o foco para a guia Configurações.Pressione Enter para mostrar aliases e pressione Enter novamente para ocultar aliases.
    
    Pressione Tab para mover o foco para o botão Mostrar campos.Pressione Enter para exibir uma lista de campos na fonte de dados.Use as teclas de seta para mover o foco para cada nome de campo.Pressione Enter para alternar a seleção de campos na grade de dados.
    
    ![Tabela de exemplo mostrada na guia Resumo da janela Exibir dados com o menu Mostrar campos exibido](/tableau/current/pt-br/pro/desktop/pt-br/Img/access_viewdata_showfields.png)
    
    Pressione Tab para mover o foco para a guia Downloads.Pressione Enter.Um arquivo CSV contendo seus dados personalizados é baixado em seu navegador.
    
    **Observação:** o navegador da Web que você está usando pode exigir uma combinação de teclas diferente para abrir os arquivos baixados.Consulte a documentação do navegador da Web.
    
    Pressione ALT+F4 (Windows) ou Cmd+W (Mac OS) para fechar a janela Exibir dados.
4. Para acessar os botões da barra de ferramentas, use a tecla tab para mover o foco até a área da mesma e depois use a seta para a direita para mover o foco para o próximo botão da barra de ferramentas.
    
    Pressione Enter para ativar o botão Comentários na barra de ferramentas.
    
    Digite seu comentário no campo Adicionar um comentário.Para adicionar um instantâneo ao comentário, pressione Tab para mover o foco para o botão de instantâneo.Pressione Enter para adicionar um instantâneo.Pressione Tab para mover o foco para a guia Publicar.Pressione Enter para adicionar o comentário.
    
    Pressione Tab para mover pelas opções na janela de botões, inclusive para sair da janela.

## Gerenciar conteúdo

Use as seguintes interações de teclado para gerenciar conteúdo no Tableau Server ou Tableau Cloud.

### Organizar seus favoritos ou coleções

Na página Favoritos ou coleções que você tem, é possível mover itens quando o conteúdo aparece na exibição da grade.A ordem em que você organiza os itens aparece como a ordem personalizada no menu Classificar por.Para obter mais informações, consulte [Marcar favoritos](https://help.tableau.com/current/pro/desktop/pt-br/favorites.htm).

| O que fazer | Pressionamentos de teclas |
| --- | --- |
| Selecionar item | Windows: Alt+Up Mac OS: Option+UP |
| Mover o item para a esquerda | Esquerda |
| Mover o item para a direita | Direita |
| Desfazer movimento | Esc ou Tab |
| Soltar item | Windows: Alt+Down Mac OS: Option+Down |

## Interagir com o Tableau Pulse

### Editar definições do Tableau Pulse

Ao criar ou editar uma definição de métrica no Tableau Pulse, você pode usar o teclado para navegar entre etapas e pular etapas.

![Etapas de definição do Tableau Pulse](/tableau/current/pt-br/pro/desktop/pt-br/Img/pulse_edit_definition_stepper.png)

| O que fazer | Pressionamentos de teclas |
| --- | --- |
| Mover para a próxima etapa na lista de etapas | Para a direita/Para Baixo |
| Mover para a etapa anterior na lista de etapas | Para a esquerda/Para cima |
| Abrir etapa selecionada | Enter |
| Voltar para a lista de etapas | Esc |
| Pular para salvar ou botão próximo | Janelas: Ctrl Shift Enter  
Mac OS: Cmd Shift Enter |
| Botão Pular para cancelar | Windows: Ctrl Shift Backspace  
Mac OS: Cmd Shift Delete |