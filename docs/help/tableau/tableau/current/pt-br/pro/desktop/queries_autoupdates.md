---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7d9ca3ed6779d14861fecd5fefbb7464f4023de0870a0c844e2c0fb1cfaa9e77
title: Desativar as atualizações automáticas para melhorar o desempenho
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/queries_autoupdates.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/queries_autoupdates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f9484abb05ac277d6e816befabb64ff3c07045f45cd1cf875b85772731d67c18
description: Turn off automatic updates to boost performance while building views.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Desativar as atualizações automáticas para melhorar o desempenho

Quando você coloca um campo em uma divisória, o Tableau gera a exibição resultante consultando a fonte de dados. Quando a exibição de dados criada é complexa por ter muitos campos, as consultas podem levar muito tempo. Para melhorar o desempenho, é possível desativar as atualizações automáticas ao compor uma exibição e depois consultar a fonte de dados ao concluir.

## Atualizações automáticas para planilhas

Para desativar as atualizações das planilhas, clique no botão Pausar atualizações automáticas![Ícone Consultas automáticas selecionado.](/tableau/current/pt-br/pro/desktop/pt-br/Img/autoqueries_selected.png)na barra de ferramentas. Também é possível ativar e desativar atualizações automáticas pressionando F10 (Option+Command+0 no Mac) no teclado.

Embora as atualizações automáticas estejam desativadas, é possível atualizar a exibição a qualquer momento clicando no botão Executar atualização![Ícone Atualizar.](/tableau/current/pt-br/pro/desktop/pt-br/Img/runquery.png)na barra de ferramentas ou pressionando o F9 (Shift-Command-0 em um Mac).

### Identificação dos estados inválidos quando as atualizações automáticas estão desativadas

É possível entrar em um estado inválido quando as atualizações automáticas estão desativadas. Quando isso acontece, a exibição é dessaturada e comandos inválidos são desabilitados. A exibição e os comandos são disponibilizados novamente ao clicar em Executar atualização na barra de ferramentas.

Por exemplo, a exibição a seguir está com as atualizações automáticas desativadas. Quando alteramos a agregação do Lucro de soma para média, a exibição ficou dessaturada para indicar que a exibição atual é inválida.

![Comparação de uma exibição que tem atualizações automáticas desativadas com a mesma exibição depois que a agregação de Lucro foi alterada de uma soma para uma média.](/tableau/current/pt-br/pro/desktop/pt-br/Img/manage_queries1.png)

## Atualizações automáticas para filtros

Ao alterar um filtro, mesmo quando as atualizações automáticas para planilhas estiverem desativadas, o Tableau continua a consultar a fonte de dados para atualizar a exibição. Quando você trabalha com um conjunto de dados grande, essa ação de consulta contínua pode diminuir o desempenho, portanto o Tableau oferece uma opção para pausar as atualizações automáticas de filtros. Se você pausar as atualizações automáticas de filtros, poderá fazer quantas alterações precisar, sem ter que esperar que o Tableau atualize o filtro cada vez.

Para pausar as atualizações automáticas dos filtros, clique na seta suspensa no botão Pausar atualizações automáticas na barra de ferramentas e selecione Atualizar filtros automaticamente para limpar a marca de seleção.

Para retomar as atualizações automáticas dos filtros, clique na seta suspensa no botão Pausar atualizações automáticas na barra de ferramentas e selecione Atualizar filtros automaticamente novamente. Também é possível clicar no botão Executar atualização![Ícone Atualizar.](/tableau/current/pt-br/pro/desktop/pt-br/Img/runquery.png) na barra de ferramentas a qualquer momento para atualizar a exibição manualmente.

## Como Atualizações automáticas afetam painéis e históricos

Configure as atualizações automáticas por exibição. Isso significa que você pode ter um painel no qual algumas exibições são atualizadas automaticamente, e outras não. Da mesma forma, você pode ter uma história na qual alguns pontos são atualizados automaticamente, e outros não. Porém, quando os painéis ou os históricos são publicados no Tableau Server, as atualizações automáticas não afetam nenhuma das exibições de colaboração em um histórico ou painel, ou afetam todas as exibições.