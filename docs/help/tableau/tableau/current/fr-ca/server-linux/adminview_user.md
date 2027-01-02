---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 73ff7c5b236328e2fbb4851ea2bf17546a81879f69822b9cb4f3ddd22b2eabc5
title: Actions par utilisateur spécifique
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/adminview_user.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/adminview_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2d1cc46f42b299e89a65723b65235849c48f18a5f6a599791de52bd3cb382807
description: Use the Actions by Specific User view to see how an individual user works in Tableau Server.
---
[Passer au contenu principal](#main-content)

# Actions par utilisateur spécifique

La vue Actions par utilisateur spécifique vous renseigne sur la manière dont certains utilisateurs travaillent dans votre installation de Tableau Server. Vous pouvez filtrer la vue par nom d’utilisateur, action et période. Les administrateurs de serveurs sur des installations multi-site peuvent filtrer par site.

![La visualisation affiche les actions du serveur d’un utilisateur au cours de la semaine écoulée, avec des lignes distinctes pour chaque type d’action, notamment l’accès et les interactions, les publications et téléchargements, ainsi que les abonnements.](/tableau/current/fr-ca/server-linux/fr-ca/Img/adminview_user_specific.png)

Jusqu’à trois groupes distincts de lignes chronologiques vous montrent comment un utilisateur sélectionné utilise Tableau Server sur une période que vous spécifiez (la période par défaut correspond aux 7 derniers jours). Si aucune action n’est sélectionnée pour un groupe particulier ou si aucune action n’a été effectuée, ce groupe ne s’affiche pas. Les groupes possibles sont les suivants :

- Accès et interactions : montre l’activité de connexion, l’accès aux vues et l’utilisation de la source de données. Il s’agit de toutes les interactions avec une source de données par l’utilisateur sélectionné, y compris les actualisations d’extraits programmées par cet utilisateur, ou l’utilisateur accédant à un classeur associé à cette source de données.
- Publier et télécharger : montre la publication et le téléchargement des flux, des classeurs et des sources de données.
- Abonnements : montre le nombre de courriels d’abonnement envoyés pour les classeurs et les vues. Indique également le nombre d’exécutions de flux.

Un graphique à barres situé au bas de la vue montre les éléments que l’utilisateur sélectionné utilise.

Utilisez la légende au bas de la vue pour afficher un sous-ensemble des actions affichées. Cliquez sur une seule action pour mettre en surbrillance la ligne pour l’action, ou faites un **Ctrl + Clic** sur plusieurs actions afin d’en mettre en surbrillance plus d’une. Pour effacer la sélection et afficher toutes les actions sélectionnées, cliquez sur une action dans la légende.