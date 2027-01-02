---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2105a9bed804a5623672e7843feb89173eb74c5d08c0a0cb1b5929770cb7cae6
title: Melhorias de acessibilidade adicionadas pela versão
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/tableau/accessibility_updates.md
canonical_url: https://help.tableau.com/current/tableau/pt-br/accessibility_updates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ccf17fb418ebbd6e564816c3490bbfad5e811364e342d6741896efdcbcda8592
description: "Observação: para ver todos os recursos adicionados pelo Tableau por versão, use o Navegador de versões do Tableau"
---
[Pular para o conteúdo principal](#main-content)

# Melhorias de acessibilidade adicionadas pela versão

> [!TIP]
> 
> **Observação**: para ver todos os recursos adicionados pelo Tableau por versão, use o [Navegador de versões do Tableau.](https://help.tableau.com/current/tableau/pt-br/whatsnew_all.htm)

## Melhorias de acessibilidade adicionadas no Tableau 2026.3

### Temas expandidos controlados pelo visualizador

Os temas controlados pelo visualizador estão se expandindo para incluir visualizações.Os visualizadores podem escolher entre os modos claro e escuro, com as visualizações se adaptando automaticamente à versão em modo escuro das cores escolhidas pelo criador.

### Criação de painel acessível

Os criadores agora podem navegar pelos contêineres e posicionar elementos do canvas usando uma nova grade alfanumérica projetada para tecnologias assistivas.Esta atualização permite que usuários de leitores de tela entendam o layout espacial e acompanhem as alterações no canvas em tempo real.

## Melhorias de acessibilidade adicionadas no Tableau 2026.2

### Temas controlados pelo visualizador

Os clientes podem selecionar se o portal de exibição do Tableau aparece no modo escuro ou claro.Esta primeira versão se aplica apenas à barra de ferramentas e às áreas de navegação.

### Criação expandida de visualizações acessíveis

Na experiência de criação de visualizações, os criadores podem usar um menu de contexto em cada item do painel de criação de painéis para mover itens para o canvas sem um mouse.Esta atualização torna compatíveis destinos de soltura adicionais em todo o canvas do painel.

## Melhorias de acessibilidade adicionadas no Tableau 2026.1

### Criação de visualização acessível

Os criadores agora podem criar visualizações baseadas na Web e organizar campos usando apenas um teclado e um leitor de tela.Essa atualização cria uma experiência de acessibilidade consistente para nossos clientes, permitindo que os usuários gerem informações sem a necessidade de um mouse.

## Melhorias de acessibilidade adicionadas no Tableau 2025.3

### Texto alternativo para filtros

Os autores podem fornecer contexto sobre o que um filtro muda em um painel ou uma visualização para as pessoas que usam leitores de tela.

Para adicionar texto alternativo a um filtro:

1. Na barra de ferramentas, selecione Planilha e, em seguida, Acessibilidade.
2. No menu suspenso Texto alternativo do filtro, selecione o filtro desejado.
3. Digite o texto alternativo na caixa fornecida.
4. Selecione OK.

### Seleção de anúncio do leitor de tela

Autores do Tableau Cloud, Tableau Server e Tableau Public agora podem personalizar como a tecnologia assistiva anuncia marcas em uma visualização.Eles podem optar por usar metadados de marca ou dicas de ferramentas de marca para esses anúncios.Por padrão, os leitores de tela anunciam os metadados de marca, uma decisão que tomamos porque nem todas as visualizações incluem dicas de ferramentas.

Para selecionar dicas de ferramenta de marca para anúncios de leitores de tela:

1. Na barra de ferramentas, selecione Planilha e, em seguida, Acessibilidade.
2. Marque a caixa Usar dica de ferramenta de marca para texto alternativo em marcas.
3. Selecione OK.  
      
    ![Caixa de diálogo de acessibilidade com textos explicativos para adicionar texto alternativo para filtros (1) e usar dicas de ferramentas de marca para texto alternativo em marcas (2).](/tableau/current/pt-br/tableau/pt-br/Img/alt_text_for_filters.png)  
    (1) Use texto alternativo para filtros.
    
    (2) Altere a seleção de anúncio do leitor de tela.

## Melhorias de acessibilidade adicionadas no Tableau 2025.1

### Realizar ações em visualizações

Os usuários agora podem manter, excluir e classificar os dados em uma dica de ferramenta.Eles também podem selecionar e destacar marcas em uma visualização sem um mouse.

A capacidade de realizar ações em uma visualização sem o mouse possibilita que mais pessoas explorem, entendam e ajam de acordo com seus dados.Usando as teclas de Espaço, Enter e de Seta, você pode manter, excluir e destacar marcas específicas.  
  
![Usando um teclado para navegar em uma marca, onde você pode optar por manter apenas ou excluir uma marca.](/tableau/current/pt-br/tableau/pt-br/Img/access_actions.png)  
  

### Acessibilidade do modelo de dados

Com essa atualização, os usuários podem usar o teclado para se mover entre tabelas e campos relacionados no modelo de dados com as teclas de Seta e a tecla Tab.Um leitor de tela lerá informações em dicas de ferramentas e informações sobre as tabelas selecionadas.Para relacionamentos, o leitor de tela fornecerá contexto.Ele informa para quais tabelas navegar, dependendo da origem da tabela do relacionamento.  
  
![Usando um teclado para percorrer tabelas e campos em um modelo de dados de relacionamento do Tableau.](/tableau/current/pt-br/tableau/pt-br/Img/access_data_model.png)  
  

### Configurações de acessibilidade: personalizar quando os alertas informativos são descartados automaticamente

Por padrão, os alertas usados para fornecer informações não críticas são descartados automaticamente após 5 segundos.Com essa atualização, você pode alterar a configuração para aumentar o tempo para descartar automaticamente ou não os alertas não críticos.  
  
![Configuração de acessibilidade no Tableau Cloud permitindo que um usuário opte por não descartar automaticamente os alertas não críticos.](/tableau/current/pt-br/tableau/pt-br/Img/access_settings.png)  
  

- Para alterar essa configuração, vá para Minhas configurações de conta no Tableau Cloud.
- Selecione a guia Configurações e vá até a seção Acessibilidade.
- Marque ou desmarque a caixa para descartar automaticamente os alertas não críticos.
- Use as teclas de seta para aumentar ou diminuir o tempo para dispensar alertas não críticos.

## Melhorias de acessibilidade adicionadas no Tableau 2024.3

### Navegação de visualização: todos os tipos de visualização online

Os usuários agora podem navegar pelas marcas em todos os tipos de visualização on-line no Tableau Cloud usando um teclado e outras tecnologias assistivas.

Para ativar a experiência, acesse uma visualização e pressione Enter.

1. Selecione Enter novamente para navegar pelas marcas.
2. Use as teclas de Seta para navegar entre cabeçalhos, colunas e linhas.

Se sua visualização tiver um eixo duplo ou se for um gráfico de dispersão ou mapa, um recurso de navegação adicional será exibido.Use as teclas de seta para mover o foco para um grupo de marcas e selecione Enter para navegar pelas marcas no grupo.

1. Para sair da tabela de texto, pressione Esc.

## Melhorias de acessibilidade adicionadas no Tableau 2024.2

### Navegação de visualização: todas as visualizações lineares

Os usuários agora podem usar o teclado para navegar pelas marcas em algumas visualizações, incluindo gráficos de barras e linhas, gráficos combinados, mapas de calor e assim por diante.Visualizações não incluídas são gráficos de dispersão e mapas.Um cliente que usa um leitor de tela ouvirá as informações de cada dica de ferramenta.

As visualizações lineares seguem uma ordem de leitura natural, como um gráfico de linhas.  
  
![Uma visualização linear de um gráfico de linhas.](/tableau/current/pt-br/tableau/pt-br/Img/linegraph.png)

As visualizações não lineares não seguem uma ordem de leitura natural, como um gráfico de dispersão.  
  
![Uma visualização não linear de um gráfico de dispersão.](/tableau/current/pt-br/tableau/pt-br/Img/scatterplot.png)  

Para ativar a experiência, basta acessar uma tabela de texto.

1. Selecione Enter para acessar a visualização.
2. Selecione Enter novamente para navegar pelas marcas.
3. A partir daí, use as teclas de seta para navegar entre colunas, linhas e cabeçalhos.

## Melhorias de acessibilidade adicionadas no Tableau 2024.1

### Navegação de visualização: tabelas de texto

Os usuários agora podem usar apenas um teclado e tecnologia assistiva para navegar pelas marcas de uma tabela de texto.Um cliente que usa um leitor de tela ouvirá as informações de cada dica de ferramenta.

Para ativar a experiência, basta acessar uma tabela de texto.

1. Selecione Enter para acessar a visualização.
2. Selecione Enter novamente para navegar pelas marcas.
3. A partir daí, use as teclas de seta para navegar entre colunas, linhas e cabeçalhos.

Atualizamos a experiência de visualização de dados para que possa ser aberta usando Shift + Enter.

## Melhorias de acessibilidade adicionadas no Tableau 2023.3

### Alt text editável

Os usuários agora têm três pontos de entrada para editar texto alternativo “alt text” no Cloud e no Server.Isso inclui um menu de contexto de visualização em um painel, além da planilha e do Guia de Dados.  
  
![Um menu de contexto de visualização acessado em um painel com o item de menu Acessibilidade selecionado.](/tableau/current/pt-br/tableau/pt-br/Img/accessibility_dashboardcontext.png)

Este recurso agora está disponível no Tableau Desktop, incluindo todos os três pontos de entrada.

O texto alternativo afeta apenas as visualizações renderizadas on-line.

## Melhorias de acessibilidade adicionadas no Tableau 2023.2

### Melhorias na acessibilidade do cartão

Movemos os metadados do conteúdo para um widget popover para facilitar a descoberta.Também adicionamos navegação completa pelo teclado (incluindo ações de seleção e lote) à visualização em grade.Essas ações agora estão disponíveis no navegador móvel.Corrigimos o indicador de foco para permitir que os clientes naveguem com confiança pelo conteúdo.

### Alt text editável

Os usuários agora podem editar o texto alternativo gerado automaticamente ou “texto alt” no Tableau Cloud e no Server.Isso pode ser feito por meio do Guia de Dados e do menu Planilha.  
  
![Caixa de diálogo Editar texto alternativo acessada por meio do Guia de Dados.](/tableau/current/pt-br/tableau/pt-br/Img/accessibility_alttext.png)

## Melhorias de acessibilidade adicionadas no Tableau 2023.1

### Texto alternativo gerado automaticamente

As visualizações agora têm texto alternativo gerado automaticamente para clientes que usam leitores de tela.O texto alternativo é gerado com base em uma fórmula que inclui o título, o tipo de visualização e informações sobre as colunas e linhas.

### Navegação de recursos à esquerda

Removemos a duplicação de rótulos e adicionamos contexto.

## Melhorias de acessibilidade adicionadas no Tableau 2022.4

### Links de cartão de miniatura

Substituímos URLs complexas em cartões de miniatura pelo nome do conteúdo.Por exemplo, em vez de um leitor de tela ler "https://help.tableau.com/current/pro/desktop/pt-br/accessibility\_dashboards.htm", ele lerá "Criar painéis acessíveis".

## Melhorias de acessibilidade adicionadas no Tableau 2021.3

### Ordem de navegação via teclado

Atualizamos a navegação padrão para visualizações para que, em geral, elas se movam da esquerda para a direita e de cima para baixo.Também adicionamos um processo manual para atualizar a ordem das guias.Consulte este documento de ajuda para obter instruções.

### Paletas de cores de alto contraste

Adicionamos paletas de cores de alto contraste para visualizações.  
  
![Caixa de diálogo Editar cores com a paleta Daltônico selecionada.](/tableau/current/pt-br/tableau/pt-br/Img/access_colorblindpalette.png)