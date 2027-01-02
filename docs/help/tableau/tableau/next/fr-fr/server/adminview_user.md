---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f25d01fb9db8ba7861b8294ece9152fecc73af6905f6f5c46a9bad341ff77d73
title: Actions par un utilisateur spécifique
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server/adminview_user.md
canonical_url: https://help.tableau.com/v0.0/server/fr-fr/adminview_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 798728fe7527317e340d27f45477adb8f4e5e1d5a8588ee13271df7f9c920a05
description: Use the Actions by Specific User view to see how an individual user works in Tableau Server.
---
[Passer au contenu principal](#main-content)

# Actions par un utilisateur spécifique

La vue Actions par utilisateur spécifique vous donne des informations concernant la manière dont certains utilisateurs travaillent dans votre installation de Tableau Server. Vous pouvez filtrer la vue par nom d’utilisateur, action et période. Les administrateurs de serveurs sur des installations multi-site peut filtrer par site.

![La visualisation affiche les actions sur le serveur d’un utilisateur au cours de la semaine écoulée, avec des lignes distinctes pour chaque type d’action, notamment l’accès et les interactions, la publication et les téléchargements, et les abonnements.](/tableau/next/fr-fr/server/fr-fr/Img/adminview_user_specific.png)

Jusqu’à trois groupes distincts de lignes chronologiques vous montrent comment un utilisateur sélectionné utilise Tableau Server sur une période que vous spécifiez (la période par défaut correspond aux 7 derniers jours). Si aucune action n’est sélectionnée pour un groupe particulier ou si aucune action n’a été effectuée, ce groupe ne s’affiche pas. Les groupes possibles sont les suivants :

- Accès et interactions : montre l’activité de connexion, l’accès aux vues et l’utilisation de la source de données. Il s’agit de toutes les interactions avec une source de données par l’utilisateur sélectionné, y compris les actualisations d’extraits programmées par cet utilisateur, ou l’utilisateur accédant à un classeur associé à cette source de données.
- Publier et télécharger : montre la publication et le téléchargement des flux, des classeurs et des sources de données.
- Abonnements : montre le nombre d’emails d’abonnement envoyés pour les classeurs et les vues. Indique également le nombre d’exécutions de flux.

Un graphique à barres situé au bas de la vue montre les éléments que l’utilisateur sélectionné utilise.

Utilisez la légende au bas de la vue pour afficher un sous-ensemble des actions affichées. Cliquez sur une seule action pour mettre en surbrillance la ligne pour l’action, ou faites un **Ctrl + Clic** sur plusieurs actions afin d’en surligner plus d’une. Pour effacer la sélection et afficher toutes les actions sélectionnées, cliquez sur une action dans la légende.