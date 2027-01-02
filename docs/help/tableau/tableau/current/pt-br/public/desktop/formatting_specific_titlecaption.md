---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3afae2a560b170c58749192e8cf5c9cb4eee121a8d1151ba3d2e72c7f50bb170
title: Formatar partes individuais da exibição
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/formatting_specific_titlecaption.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/formatting_specific_titlecaption.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 49ccbaf9f84c043c7ee428dbac463e42727cb8c21d1966155dd794cc0de44a0f
description: Format individual view parts such as titles, captions, tooltips, and controls.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Formatar partes individuais da exibição

Você pode formatar partes individuais da exibição, incluindo elementos de texto como títulos, legendas e dicas de ferramentas.Você também pode formatar controles individuais, incluindo legendas, filtros, realces e controles de parâmetros.

## Elementos de texto

Há diversas maneiras pelas quais os elementos de texto, como títulos, legendas e dicas de ferramentas, podem aparecer na sua visualização.Você pode optar por ocultar ou mostrar títulos e legendas em sua planilha.Você também pode adicionar dicas de ferramentas às Marcas.

### **Mostrar títulos e legendas**

Se um título ou legenda não estiver sendo exibido, abra o menu Planilha e selecione Mostrar título ou Mostrar legenda.

Para painéis e histórias, há opções equivalentes em seus respectivos menus (como Painel > Mostrar título).Há também uma caixa de seleção para ligar ou desligar o painel ou o título da história, disponível no painel esquerdo.

![](/tableau/current/pt-br/public/desktop/pt-br/Img/dashboard_objects_left_pane.png)

### Editar títulos e legendas

1. Em uma planilha, passe o mouse sobre o título para acessar o menu de contexto, selecione a seta suspensa no lado direito e selecione Editar título ou Editar legenda.Como alternativa: 
    1. Clique com o botão direito do mouse (clique pressionando a tecla Control no Mac) no item que você deseja alterar e selecione Editar.
    2. No Tableau Cloud, clique duas vezes no título da planilha.
2. Na caixa de diálogo Editar título, modifique o texto e formate a fonte, o tamanho, o estilo, a cor e o alinhamento.Se desejado, use o menu Inserir para adicionar um texto dinâmico, como propriedades de planilha e valores de campo.Para redefinir o título ou legenda de volta para o padrão, clique em Redefinir.

![Uma caixa de diálogo chamada "Editar título" com um campo de texto editável para o nome da planilha.](/tableau/current/pt-br/public/desktop/pt-br/Img/title3.png)

### Formatar títulos e legendas

Para obter informações sobre como mostrar ou ocultar um título, consulte [Títulos](https://help.tableau.com/current/public/desktop/pt-br/view_parts.htm#Titles).

1. Em uma planilha, clique com o botão direito do mouse (clique pressionando a tecla Control, no Mac) no título ou na legenda e selecione Formatar <item>; por exemplo, Formatar título.
2. No painel **Formatar**, use as listas suspensas para alterar o sombreamento ou a borda padrão.

![Um gráfico de mapa com gráficos de pizza plotados em países em um mapa mundial.](/tableau/current/pt-br/public/desktop/pt-br/Img/title4.png)

### Editar títulos do painel

Para obter informações sobre como mostrar ou ocultar um título, consulte [Títulos](https://help.tableau.com/current/public/desktop/pt-br/view_parts.htm#Titles).

1. Em um painel, clique duas vezes no título.
2. Na caixa de diálogo Editar título que aparece, formate o título como quiser.É possível inserir um novo título para o painel ou uma descrição, bem como alterar o tipo, o tamanho, a ênfase, a cor ou o alinhamento da fonte.Também é possível digitar uma URL de site da Web e o Tableau criará um hiperlink automaticamente.
    
    **Observação**: se decidir editar o hiperlink, confira se excluiu o hiperlink inteiro e, depois, reinsira o novo.Se isso não for feito, o texto do hiperlink é atualizado, mas o caminho da URL não é atualizado.
3. Ao terminar, clique em OK.O título do painel atualiza com as alterações.

### Formatar dicas de ferramentas

As dicas de ferramentas são detalhes que aparecem quando você mantém o ponteiro do mouse sobre uma ou mais marcas em uma exibição.Elas também oferecem ferramentas convenientes para filtrar rapidamente ou remover uma seleção, selecionar marcas de mesmo valor ou exibir dados subjacentes.

- Para obter mais informações sobre dicas de ferramenta, consulte [Dicas de ferramenta](https://help.tableau.com/current/public/desktop/pt-br/view_parts.htm#Tooltips).
- Para exibir uma visualização em uma dica de ferramenta, consulte [Criar exibições nas dicas de ferramenta (visualização em dica de ferramenta)](https://help.tableau.com/current/public/desktop/pt-br/viz_in_tooltip.htm).

Você pode editar a dica de ferramenta para incluir tanto texto estático quanto dinâmico.Também pode modificar os campos incluídos na dica de ferramenta automática.

1. No cartão Marcas, selecione Dica de ferramenta.As dicas de ferramenta são especificadas por planilha e podem ser formatadas usando as ferramentas na parte superior da caixa de diálogo Editar dica de ferramenta.
2. Use o menu Inserir na parte superior da caixa de diálogo para adicionar texto dinâmico como, por exemplo, valores de campo, propriedades da planilha e muito mais.
3. Use as ferramentas de formatação na parte superior da caixa de diálogo Editar dica de ferramenta.

Existem várias personalizações opcionais também.

#### Alterar a cor de fundo e a opacidade da dica de ferramenta

É possível personalizar o sombreamento e a transparência do plano de fundo das dicas de ferramenta na planilha para combinar com o seu design ou facilitar a leitura do texto.Para ajustar as configurações de opacidade e cor de fundo, use a caixa de diálogo Editar dica de ferramenta ou o painel Formatar.

##### Tableau Desktop versão 26.3 e posteriores:

1. Selecione Formatar > Sombreamento.
2. No painel Formatar sombreamento, localize Dica de ferramenta.
3. Selecione o menu suspenso Dica de ferramenta para abrir a paleta de cores.
4. Selecione uma cor na paleta ou selecione Mais cores… para obter mais opções.
5. Arraste o controle deslizante Opacidade ou insira uma porcentagem para ajustar a transparência.  
      
    ![Caixa de diálogo de formatação da dica de ferramenta.](/tableau/current/pt-br/public/desktop/pt-br/Img/tooltips.png)

##### Tableau Cloud e Server:

1. Selecione Formatar \> Planilha.
2. Expanda o painel Sombreamento e localize Dica de ferramenta.
3. Selecione o menu suspenso Dica de ferramenta (ou Preenchimento) para abrir a paleta de cores.
4. Selecione uma cor da paleta ou insira um código hexadecimal personalizado.
5. Arraste o controle deslizante Opacidade ou insira uma porcentagem para ajustar a transparência.

##### Caixa de diálogo Editar dica de ferramenta:

1. No cartão Marcas, selecione Dica de ferramenta, ou selecione Planilha \> Dica de ferramenta.
2. Na caixa de diálogo Editar dica de ferramenta, selecione o menu suspenso de sombreamento de fundo (ícone de balde de tinta) na barra de ferramentas de formatação.
3. Selecione uma amostra de cor da paleta ou selecione Mais cores... para mais opções.
4. Arraste o controle deslizante Opacidade ou insira uma porcentagem para ajustar a transparência.  
      
    ![Opções de formatação de dica de ferramenta encontradas na caixa de diálogo Editar dica de ferramenta.](/tableau/current/pt-br/public/desktop/pt-br/Img/tooltipformat.png)

#### Valores dinâmicos de texto

Use a lista suspensa Inserir no topo da caixa de diálogo para adicionar um texto dinâmico como, por exemplo, valores de campo, propriedades de planilha e muito mais.

A opção Todos os campos no menu Inserir adiciona todos os nomes de campo e valores usados na exibição.A inserção do parâmetro Todos os campos atualizará a dica de ferramenta quando a exibição for alterada.Também é possível usar a opção Todos os campos para excluir campos.

#### Botões de comando

Selecione a opção Incluir botões de comando para mostrar a filtragem e exibir as opções de dados na dica de ferramenta.

Por exemplo, incluir botões de comando adicionará os botões Manter apenas, Excluir e Exibir dados na dica de ferramenta.Esses botões de comando estão disponíveis no Tableau Desktop e quando a exibição é publicada na Web ou exibida em um dispositivo móvel.Desmarcar Incluir botões de comando também ocultará o resumo de agregação se várias marcas forem selecionadas.

#### Seleção por categoria

Marque a caixa Permitir seleção por categoria para selecionar marcas em uma exibição de mesmo valor ao selecionar um campo discreto em uma dica de ferramenta.Para obter mais informações, consulte [Dicas de ferramenta](https://help.tableau.com/current/public/desktop/pt-br/view_parts.htm#Tooltips).

## Controles

A partir da versão 2024.2 do Tableau, você pode formatar controles, incluindo legendas, filtros rápidos, marcadores e controles de parâmetros individualmente ou todos juntos.Nas versões do Tableau 2024.1. e anteriores, esses controles assumem qualquer formatação aplicada no nível da planilha.

### Mostrar controles

#### Legendas

Uma legenda é exibida automaticamente na planilha quando você codifica marcas, soltando-as nos cartões Cor, Forma ou Tamanho.

#### Filtros

Se você não estiver vendo um controle de filtro, passe o mouse sobre o campo na caixa de filtros, expanda o menu de contexto e selecione Mostrar filtro.

#### Destacadores

Um destacador é exibido automaticamente na planilha quando ela é ativada.

Para saber mais sobre os destacadores, consulte [Destacar pontos de dados em contexto.](https://help.tableau.com/current/pro/desktop/pt-br/actions_highlight_highlighter.htm)

#### Parâmetros

Se você não estiver vendo um controle de parâmetro, passe o mouse sobre o parâmetro no painel de dados, expanda o menu de contexto e selecione Mostrar parâmetro.

Para saber mais sobre parâmetros, consulte [Criar parâmetros](https://help.tableau.com/current/pro/desktop/pt-br/parameters_create.htm).

### Formatar controles no Tableau Desktop

1. No controle, expanda o menu de contexto clicando na seta suspensa no canto superior direito da caixa.  
      
    ![Caminho do menu de contexto de controle destacado.](/tableau/current/pt-br/public/desktop/pt-br/Img/format_individualcontrol_context.png)
2. Selecione Formatar…
3. Selecione Este \[Controle\]... ou Todos \[Controles\]...
    
      
    ![Menu de contexto de controle de parâmetros](/tableau/current/pt-br/public/desktop/pt-br/Img/format_individualcontrol_desktop.png)  
    
    Se você selecionar Este \[Controle\]..., quaisquer atualizações de formatação feitas serão aplicadas somente ao controle selecionado.Se você selecionar Todos \[Controles\]..., qualquer formatação atualizada será aplicada a todo esse tipo de controle, como todos os parâmetros.
4. Faça suas alterações de formatação no painel de formatação no lado esquerdo da visualização. Você pode formatar o título e o corpo do texto, incluindo fonte, estilo da fonte, texto e cor.Você também pode formatar o sombreamento e a borda do fundo.

Observação: no Tableau Desktop, a formatação de um controle individual substitui a formatação aplicada no nível da planilha.Se desejar que as alterações de formatação subsequentes sejam aplicadas a todos os elementos, você deverá primeiro limpar a formatação aplicada no nível de controle individual.Alguns elementos de formatação, como bordas, podem não ser renderizados em uma planilha, mas serão exibidos na visualização quando adicionados a um painel.

### Controles de formato no Tableau Cloud e Tableau Server

1. No controle, expanda o menu de contexto clicando na seta para baixo no canto superior direito da caixa.
2. Selecione Formatar.
    
    Um painel Formatar é exibido à direita da visualização.  
      
    ![Formate o painel de controle individual no Tableau Cloud.O controle selecionado é destacado.](/tableau/current/pt-br/public/desktop/pt-br/Img/format_individualcontrol_cloud.png)
3. Por padrão, as alterações são definidas para serem aplicadas ao controle selecionado apenas.Se desejar formatar todos os tipos de controle desta visualização, como todos os filtros, selecione Todos.
4. Faça as alterações de formatação.Você pode formatar o texto, incluindo fonte, estilo da fonte, texto e cor, e pode formatar o sombreamento e a borda do plano de fundo.Você também pode optar por mostrar ou ocultar o título do controle nesse painel.

Observação: no Tableau Cloud, você pode acessar controles de formatação individuais na planilha; a formatação de controles individuais não está acessível em um painel.

Para obter mais informações sobre a adição de controles, incluindo legendas, filtros e controles de parâmetros a uma planilha, consulte [Divisórias adicionais, legendas, cartões e controles](https://help.tableau.com/current/pro/desktop/pt-br/buildmanual_shelves.htm#additional-shelves-legends-cards-and-controls).