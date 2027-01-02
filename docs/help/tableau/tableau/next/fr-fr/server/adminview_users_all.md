---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 531309f7f562dd54c4a41c179354e88e113116c4bc595a52938d22874682f437
title: Actions par tous les utilisateurs
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server/adminview_users_all.md
canonical_url: https://help.tableau.com/v0.0/server/fr-fr/adminview_users_all.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 77beac3692e6a7fb097d4ff719600ae02a90776aa0b4f52f3f0597b64ca4417e
description: Use the Actions by All Users view to see overall usage and active user counts on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Actions par tous les utilisateurs

La vue Actions par tous les utilisateurs vous donne des informations concernant la manière dont votre installation de Tableau Server est utilisée. Vous pouvez filtrer la vue par action et par période. Les administrateurs de serveurs peuvent filtrer par site. Le nombre total d’utilisateurs montre le nombre d’utilisateurs qui ont effectué une action. Cette valeur ne varie pas selon le filtrage. Le nombre d’utilisateurs actifs montre le nombre d’utilisateurs actifs qui ont effectué une des actions sélectionnées.

![Un graphique en courbes affiche les actions effectuées par les utilisateurs sur un serveur sur une durée de sept jours.](/tableau/next/fr-fr/server/fr-fr/Img/adminview_user_access.png)

Jusqu’à trois groupes distincts de lignes chronologiques vous montrent comment les utilisateurs utilisent Tableau Server sur une période que vous spécifiez (la période sélectionnée concerne les 7 derniers jours). Si aucune action n’est sélectionnée pour un groupe particulier, ce groupe ne s’affiche pas. Les groupes possibles sont les suivants :

- Accès et interactions : montre l’activité de connexion, l’accès aux vues et l’utilisation de la source de données.
- Publier et télécharger : montre la publication et le téléchargement des flux, des classeurs et des sources de données.
- Abonnements : montre le nombre d’emails d’abonnement envoyés pour les classeurs et les vues. Indique également le nombre d’exécutions de flux.

Utilisez la légende au bas de la vue pour afficher un sous-ensemble des actions affichées. Cliquez sur une seule action pour mettre en surbrillance la ligne pour l’action, ou faites un **Ctrl + Clic** sur plusieurs actions afin d’en surligner plus d’une. Pour effacer la sélection et afficher toutes les actions sélectionnées, cliquez sur une action dans la légende.