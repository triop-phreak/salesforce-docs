---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b75549eaf26b61fe1020ee432b95768e00dd3b0e1ff59cf43472716636aac607
title: Botão Destacar da barra de ferramentas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/actions_highlight_toolbar.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/actions_highlight_toolbar.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 08e04d9d42aa0a70a5fba4e2a395cb8c8ba35af8c34148ee7b7df67954688343
description: Use the toolbar highlight button to emphasize related marks across a view by selected fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Botão Destacar da barra de ferramentas

Outra forma de adicionar uma ação de destaque é usar o botão Destaque na barra de ferramentas. Semelhante ao destaque de legenda, o botão barra de ferramentas permite que você destaque uma coleção de marcas relacionadas na exibição da mesma forma que o destaque bidirecional faz. Para ativar o destaque, selecione os campos que deseja destacar no menu da barra de ferramentas. A lista suspensa mostra os campos ativos na exibição. Em seguida, selecione uma marca na exibição para ver os dados relacionados.

![Menu de destaque acessado pela barra de ferramentas.](/tableau/current/pt-br/public/desktop/pt-br/Img/highlightaction10.png)

Por exemplo, a exibição abaixo mostra Vendas versus Lucro por Região. Se você seleciona desabilitar o destaque para Modo de envio, quando uma marca for selecionada, todas as outras marcas que foram enviadas por modo de envio daquela marca são destacadas. Neste exemplo, é possível ver rapidamente todos os produtos nos Estados Unidos que foram enviados por Segunda classe.

![Destacador usado para ver todos os produtos em uma visualização enviada por segunda classe.](/tableau/current/pt-br/public/desktop/pt-br/Img/highlightaction11.png)

O menu da barra de ferramentas também permite destacar Todos os campos ou Datas e horas. Todos os campos considera todos os campos na exibição ao determinar os registros correspondentes; Datas e horas considera todos os campos de data e hora na exibição.

Quando você usa o botão da barra de ferramentas Destaque no Tableau Desktop, uma ação é criada na caixa de diálogo Ações. Você pode modificar a ação para criar um comportamento de destaque mais avançado. Para obter mais informações sobre ações de edição, consulte [Criar ações de destaque avançadas](https://help.tableau.com/current/public/desktop/pt-br/actions_highlight_advanced.htm).

Finalmente, você pode usar o botão da barra de ferramentas para desabilitar o destaque na pasta de trabalho inteira ou somente na planilha ativa. Essas opções desabilitam o destaque apenas da legenda. Eles não desabilitam a capacidade de destacar marcas manualmente ou usar o controle Destacador.

Quando você desativa o destaque pelo botão da barra de ferramentas, o ícone destacar fica oculto na legenda e a opção de menu Destacar itens selecionados fica esmaecida no menu de contexto da legenda.

![Opção para desabilitar o destaque na barra de ferramentas.](/tableau/current/pt-br/public/desktop/pt-br/Img/highlightaction12.png)