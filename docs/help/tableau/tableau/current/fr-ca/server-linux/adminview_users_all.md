---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 00c924d97be71bca05edff35e0d64e793211962b317745070cfe0bac0c0b7c71
title: Actions par tous les utilisateurs
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/adminview_users_all.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/adminview_users_all.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d45335bfbbaf65f25f1235b1cecd992eeb8681f0307fedfe0e0d4cb97ea22408
description: Use the Actions by All Users view to see overall usage and active user counts on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Actions par tous les utilisateurs

La vue Actions par tous les utilisateurs vous renseigne sur la manière dont votre installation de Tableau Server est utilisée. Vous pouvez filtrer la vue par action et par période. Les administrateurs de serveurs peuvent filtrer par site. Le nombre total d’utilisateurs montre le nombre d’utilisateurs qui ont effectué une action. Cette valeur ne varie pas selon le filtrage. Le nombre d’utilisateurs actifs montre le nombre d’utilisateurs actifs qui ont effectué une des actions sélectionnées.

![Un graphique en courbes affiche les actions effectuées par les utilisateurs sur un serveur pendant une durée de sept jours.](/tableau/current/fr-ca/server-linux/fr-ca/Img/adminview_user_access.png)

Jusqu’à trois groupes distincts de lignes chronologiques vous montrent comment les utilisateurs utilisent Tableau Server sur une période que vous spécifiez (la période sélectionnée concerne les 7 derniers jours). Si aucune action n’est sélectionnée pour un groupe particulier, ce groupe ne s’affiche pas. Les groupes possibles sont les suivants :

- Accès et interactions : montre l’activité de connexion, l’accès aux vues et l’utilisation de la source de données.
- Publier et télécharger : montre la publication et le téléchargement des flux, des classeurs et des sources de données.
- Abonnements : montre le nombre de courriels d’abonnement envoyés pour les classeurs et les vues. Indique également le nombre d’exécutions de flux.

Utilisez la légende au bas de la vue pour afficher un sous-ensemble des actions affichées. Cliquez sur une seule action pour mettre en surbrillance la ligne pour l’action, ou faites un **Ctrl + Clic** sur plusieurs actions afin d’en mettre en surbrillance plus d’une. Pour effacer la sélection et afficher toutes les actions sélectionnées, cliquez sur une action dans la légende.