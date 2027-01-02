---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ef427342ca73396117f2c2a458f8178ce2f7beed2c8514ff75f8183f3c4bb29
title: Utiliser des vues personnalisées
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/customview.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/customview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2ac9ffefa5ebf3a48c1e4a6702472375a21218939852f4b03aa8e647b170863e
description: Create a custom view to save and share your modifications to a Tableau view and find custom views that others have saved.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Utiliser des vues personnalisées

Une vue personnalisée est un raccourci vers un état d’interaction spécifique, tel que la sélection de filtres et le tri, pour une visualisation publiée. Les vues personnalisées n’affectent pas le contenu sous-jacent. Elles s’avèrent pratiques si vous vous retrouvez à ajuster les mêmes filtres ou à agrandir les mêmes données chaque fois que vous regardez une visualisation.

Les vues personnalisées sont différentes de l’édition Web, qui modifie le contenu publié sous-jacent. Consultez [Modifier des vues Tableau sur le Web](https://help.tableau.com/current/pro/desktop/fr-ca/web_author_build_view.htm).

Si les vues personnalisées sont spécifiquement destinées aux paramètres de filtrage, envisagez d’intégrer les paramètres de filtrage dans une URL partagée. Consultez [Filtrer un tableau de bord publié en modifiant l’URL](https://www.thedataschool.co.uk/paul-hunt/filter-a-published-dashboard-by-editing-the-url) de [The Data School](https://www.thedataschool.co.uk/).

## Remarques sur les vues personnalisées

- Une vue personnalisée ne modifie pas le contenu sur lequel elle est créée.
- Le fait de supprimer un contenu d’origine supprime ses vues personnalisées.
- Si le contenu d’origine est mis à jour ou republié, la vue personnalisée est également mise à jour.
    
    > [!TIP]
    > 
    > **Conseil** : Certaines modifications apportées au contenu d’origine peuvent endommager la vue personnalisée. Consultez [Gérer le contenu avec des vues personnalisées](https://help.tableau.com/current/pro/desktop/fr-ca/customview_update.htm) pour connaître les meilleures pratiques de modification de contenu avec des vues personnalisées.
- Si un utilisateur est supprimé du site, toutes les vues personnalisées partagées dont il était propriétaire sont également perdues.
- Les abonnements basés sur des vues personnalisées et les alertes basées sur les données peuvent être plus délicats que ceux qui sont basés sur le contenu d’origine.

**Remarque** : Depuis la version 2022.3, Tableau a remplacé les noms d’utilisateur figurant dans l’URL de la vue personnalisée par des identifiants. Les URL mises en signet continuent de fonctionner mais sont redirigées vers le nouveau schéma d’URL. Ce changement est d’ajouter plus de protection des données de l’entreprise et de l’utilisateur.

## Créer une vue personnalisée

Commencez par accéder à la vue individuelle. Effectuez les modifications que vous souhaitez capturer dans la vue personnalisée, telles que la sélection de repères, le filtrage des données ou la modification des tris.

1. Lorsque vous êtes prêt à enregistrer les modifications que vous avez apportées comme vue personnalisée, sélectionnez Enregistrer une vue personnalisée à partir de la barre d’outils.
    
    **Remarque** : Le bouton Enregistrer une vue personnalisée apparaît dans la barre d’outils après que ayez apporté des modifications à la vue actuelle.
2. Dans la boîte de dialogue Enregistrer une vue personnalisée, entrez un nom pour la vue personnalisée.
3. (Facultatif) Sélectionnez Choisir comme valeur par défaut.
4. (Facultatif) Sélectionnez Rendre visible pour les autres. La vue personnalisée est ainsi accessible à tous ceux qui peuvent voir le contenu d’origine. Cependant, il existe plusieurs cas où cette option n’est pas disponible :
    - L’utilisateur est un rôle de site Viewer.
    - Le [paramètre de visibilité de l’utilisateur](https://help.tableau.com/current/server/fr-ca/user_visibility.htm#limit-user-visibility) du site est défini sur Limité.
    - La capacité d’autorisation [Partage personnalisé](https://help.tableau.com/current/server/fr-ca/permissions_capabilities.htm#workbooks) est refusée sur le classeur.
5. Enregistrez vos modifications.

## Trouver une vue personnalisée

### Dans une vue

Lorsque vous consultez une visualisation, vous pouvez passer à une autre vue personnalisée en sélectionnant l’icône Vue dans la barre d’outils. Si un espace est disponible dans la barre d’outils, le nom de la vue personnalisée que vous consultez s’affiche.

Toutes les vues personnalisées que vous avez créées et toutes les vues personnalisées visibles créées par d’autres utilisateurs apparaissent dans la liste.

### Dans un classeur

Lorsque vous examinez le contenu au niveau du classeur, utilisez l’onglet Vues personnalisées pour afficher toutes les vues personnalisées disponibles pour ce classeur.

![Table des vues personnalisées avec des noms, des actions, une vue d’origine et des informations sur le propriétaire. Le menu contextuel est développé pour l’une des vues de la liste, révélant les options pour changer de propriétaire ou pour supprimer.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/customviews_tab.png)

## Définir une vue personnalisée par défaut

Lorsque vous avez trouvé ou créé une vue personnalisée, vous en faites la vue par défaut qui s’affiche lorsque vous ouvrez cette visualisation.

1. Sélectionnez l’icône Vue dans la barre d’outils.
2. Vérifiez l’option Définir cette vue comme votre vue par défaut.
3. Fermez la boîte de dialogue pour sauvegarder.

La prochaine fois que vous ouvrirez cette visualisation, vous accéderez à cette vue personnalisée.

## Partager une vue personnalisée

Par défaut, les vues personnalisées sont privées et ne sont visibles que par l’utilisateur qui les a créées.

**Remarque** : Les utilisateurs disposant d’un rôle sur le site Viewer ne peuvent pas rendre les vues personnalisées visibles à d’autres utilisateurs. Toutefois, ils peuvent partager une vue personnalisée en copiant et en partageant l’URL.

Les utilisateurs disposant d’un rôle sur le site Explorer ou supérieur peuvent définir une vue personnalisée comme étant visible par d’autres. Ce paramètre permet à toute personne ayant accès au contenu d’origine de consulter la vue personnalisée.

Pour modifier une vue personnalisée privée existante de manière à ce qu’elle soit visible par d’autres personnes (ou pour rendre une vue visible privée) :

1. Sélectionnez l’icône Vue dans la barre d’outils.
2. Changez l’icône en forme d’œil à la vue que vous souhaitez partager vers l’état souhaité.
3. Fermez la boîte de dialogue pour sauvegarder.

L’œil avec une barre oblique ![L’icône Masquer les vues personnalisées, qui représente un œil traversé par une ligne diagonale.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/customviews_hide.png) indique que la vue est privée. L’œil ![Icône Afficher les vues personnalisées, qui est un symbole d’œil ouvert.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/customviews_show.png) indique que la vue est visible par les autres utilisateurs.

## Supprimer une vue personnalisée

Pour supprimer une vue personnalisée :

1. Sélectionnez l’icône Vue dans la barre d’outils.
2. Sélectionnez l’icône de corbeille de la vue que vous souhaitez supprimer.
3. Confirmez que vous souhaitez supprimer la vue.

### Procédez avec soin lors de la suppression

Si vous êtes le propriétaire d’une vue personnalisée visible par d’autres personnes, retenez qu’en la supprimant, elle est supprimée pour tout le monde.

La suppression d’une vue personnalisée supprime également tous les abonnements basés sur cette vue personnalisée ou toutes les alertes basées sur les données.

## Gérer les vues personnalisées

Les administrateurs peuvent modifier la propriété des vues personnalisées et supprimer les vues personnalisées créées par d’autres utilisateurs, sauf si la [visibilité des utilisateurs](https://help.tableau.com/current/server/fr-ca/user_visibility.htm) est définie sur limitée pour le site.

Les vues personnalisées peuvent être gérées pour un élément de contenu ou pour un utilisateur spécifique.

1. Accédez à l’onglet Vues personnalisées du classeur ou de l’utilisateur.
2. Utilisez le menu d’action pour modifier le propriétaire ou supprimer la vue personnalisée.

![Table des vues personnalisées avec des noms, des actions, une vue d’origine et des informations sur le propriétaire. Le menu contextuel est développé pour l’une des vues de la liste, révélant les options pour changer de propriétaire ou pour supprimer.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/customviews_tab.png)

> [!TIP]
> 
> **Conseil** : Il est recommandé de modifier la propriété de toutes les vues personnalisées appartenant à un utilisateur avant de les supprimer du site. La suppression d’un utilisateur entraîne également la suppression de ses vues personnalisées, y compris les vues publiques que d’autres utilisateurs peuvent utiliser.

### Modifiez en toute sécurité le contenu avec des vues personnalisées

Si vous modifiez une vue comportant des vues personnalisées (ou la source de données sur laquelle la vue est créée), sachez que certaines modifications peuvent endommager les vues personnalisées. Pour plus d’information, consultez [Gérer les vues personnalisées](https://help.tableau.com/current/pro/desktop/fr-ca/customview_update.htm).

## Autres articles de cette section