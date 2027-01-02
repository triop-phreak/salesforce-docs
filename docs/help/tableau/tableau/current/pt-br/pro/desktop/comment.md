---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7a386ca4879247c2b0719727aad7fdeb83f321471a3737f64db5775b21e3d1a2
title: Comentários sobre exibições
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/comment.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/comment.htm
source_site: help.tableau.com
content_type: documentation
content_hash: defe4984e88052ff02a657e9368e08e3410a1f841a1a4404350d355723e38cf6
description: Add comments on views and @mention other users to share data discoveries.
products:
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Comentários sobre exibições

Os comentários permitem o compartilhamento de uma conversa sobre a descoberta de dados com outros usuários do Tableau Server ou Tableau Cloud.

**Dica:** para manter os comentários ao republicar uma pasta de trabalho, não esqueça de usar os mesmos nomes na pasta de trabalho e na exibição.

## Adicionar comentários

1. Na barra de ferramentas acima da exibição, clique no botão de comentários.
    
    ![Barra de ferramentas com o cursor pairando sobre o ícone adicionar ou visualizar comentários.](/tableau/current/pt-br/pro/desktop/pt-br/Img/comment_toolbar_highlight.png)
2. No painel Comentários à direita, insira seus comentários.
3. Se você quiser notificar os outros sobre o comentário, inclua uma @mention. A pesquisa @mention mostra um máximo de dez usuários, em ordem alfabética. Se você tiver problemas para localizar alguém, tente procurar um nome de usuário em vez de um nome de exibição, como jjohnson em vez de Jane Johnson.
    
    ![Campo para adicionar o nome de um indivíduo a ser mencionado em um comentário.](/tableau/current/pt-br/pro/desktop/pt-br/Img/comment_mention.png)
4. Se a exibição foi filtrada, clique no ícone do instantâneo ![Ícone de instantâneo de comentário representado por um gráfico de barras com um clipe de papel no canto.](/tableau/current/pt-br/pro/desktop/pt-br/Img/comment_snapshot_icon.png) para compartilhar uma imagem interativa que destaca os dados mencionados.
    
    **Observação:** o ícone do instantâneo não aparece se uma exibição for [filtrada pelo usuário](https://help.tableau.com/current/pro/desktop/pt-br/publish_userfilters.htm), o que protege dados seguros.
5. Clique em Publicar.
    
    ![Exibição em painel de um tópico de comentários entre dois usuários sobre pontos de dados em um gráfico de barras.](/tableau/current/pt-br/pro/desktop/pt-br/Img/comments_pane.png)
6. Para filtrar uma exibição e visualizar um instantâneo dos dados detalhados, passe o mouse em cima da miniatura e clique em Visualizar.
    
    ![Exibição em painel de um instantâneo de comentário sobre um gráfico de barras.](/tableau/current/pt-br/pro/desktop/pt-br/Img/comments_pane_view_snapshot.png)
    
    A pessoa que você mencionou receberá uma notificação sobre o seu comentário. As notificações podem vir por e-mail, no centro de notificações no aplicativo do Tableau ou no aplicativo Tableau para Slack, se o site estiver conectado a uma área de trabalho do Slack. Para obter mais informações, consulte [Gerenciar suas configurações de conta](https://help.tableau.com/current/pro/desktop/pt-br/useracct.htm "#change-notification-settings") e [Receber notificações, pesquisar e compartilhar usando o aplicativo Tableau para Slack](https://help.tableau.com/current/pro/desktop/pt-br/slack_tableau.htm).

## Excluir comentários

Se um comentário é desnecessário ou incorreto, é possível excluí-lo rapidamente. Apenas clique no X no canto superior direito.

![Comente com o ícone X para excluir o comentário destacado.](/tableau/current/pt-br/pro/desktop/pt-br/Img/comment_delete.png)

É possível excluir um comentário se você o criou, se for o proprietário do conteúdo, um líder de projeto com função de site adequada ou se for um administrador. Para saber quais funções de site são necessárias para acesso completo de líder de projeto, consulte [Administração no nível do projeto](https://help.tableau.com/current/online/pt-br/projects.htm#project-admin "O link abre o artigo em uma nova guia do navegador.") na Ajuda do Tableau Cloud.