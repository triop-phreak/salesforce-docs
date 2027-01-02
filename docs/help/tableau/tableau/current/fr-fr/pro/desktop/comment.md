---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ba83d82c4385d11f59289447f44dd4cefbfe1b79cb82170254fbdd7507b7d0a
title: Commentaires sur les vues
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/comment.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/comment.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a689ee238af618614c87bc1278b1b4ea8b731b0db17f89c5082b388364e4774c
description: Add comments on views and @mention other users to share data discoveries.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Commentaires sur les vues

Les commentaires vous permettent de partager une conversation sur la découverte de données avec d’autres utilisateurs de Tableau Server ou Tableau Cloud.

**Astuce :** Pour conserver les commentaires lorsque vous republiez un classeur, veillez à utiliser les mêmes noms de classeur et de vues.

## Ajouter des commentaires

1. Dans la barre d’outils au-dessus d’une vue, cliquez sur the Commentaires.
    
    ![Barre d’outils avec curseur survolant l’icône d’ajout ou d’affichage des commentaires.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/comment_toolbar_highlight.png)
2. Dans le volet Commentaires à droite, entrez vos remarques.
3. Si vous souhaitez informer les autres du commentaire, incluez une @mention. La recherche @mention affiche un maximum de dix utilisateurs, par ordre alphabétique. Si vous avez de la difficulté à localiser quelqu’un, essayez de chercher un nom d’utilisateur au lieu d’un nom d’affichage, par exemple jjohnson au lieu de Jane Johnson.
    
    ![Champ permettant d’ajouter le nom d’un individu à mentionner dans un commentaire.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/comment_mention.png)
4. Si vous avez filtré la vue, cliquez sur l’icône d’instantané ![Icône d’instantané de commentaire représentée par un graphique à barres avec un trombone dans le coin.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/comment_snapshot_icon.png) pour partager une image interactive qui met en évidence les données que vous décrivez.
    
    **Remarque :** L’icône d’instantané ne s’affiche pas si la vue est [filtrée par l’utilisateur](https://help.tableau.com/current/pro/desktop/fr-fr/publish_userfilters.htm), ce qui protège les données sécurisées.
5. Cliquez sur Publier.
    
    ![Vue du volet d’un fil de commentaires entre deux utilisateurs sur des points de données dans un graphique à barres.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/comments_pane.png)
6. Pour filtrer une vue et voir un instantané en détail, pointez sur l’image miniature, puis cliquez sur Afficher.
    
    ![Vue du volet d’un instantané de commentaire sur un graphique à barres.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/comments_pane_view_snapshot.png)
    
    La personne que vous avez mentionnée recevra une notification relative à votre commentaire. Les notifications peuvent être envoyées par e-mail, dans le centre de notifications intégré à l’application de Tableau ou dans l’application Tableau pour Slack si le site est connecté à un espace de travail Slack. Pour plus d’informations, consultez [Modifier vos paramètres de compte](https://help.tableau.com/current/pro/desktop/fr-fr/useracct.htm "#change-notification-settings") et [Recevoir des notifications, effectuer des recherches et partager à l’aide de l’application Tableau pour Slack](https://help.tableau.com/current/pro/desktop/fr-fr/slack_tableau.htm).

## Supprimer des commentaires

Si un commentaire est superflu ou inexact, vous pouvez le supprimer rapidement. Cliquez simplement sur X dans le coin supérieur droit.

![Commentaire avec l’icône X pour supprimer le commentaire mis en surbrillance.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/comment_delete.png)

Vous pouvez supprimer un commentaire si vous l’avez créé, que vous êtes le propriétaire du contenu ou le responsable du projet doté d’un rôle sur le site approprié, ou encore un administrateur. Pour connaître les rôles sur le site requis pour un accès complet de responsable de projet, consultez [Administration au niveau des projets](https://help.tableau.com/current/online/fr-fr/projects.htm#project-admin "Le lien ouvre l’article dans un nouvel onglet de navigateur.") dans l’aide de Tableau Cloud.