---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 12d3cf2cc599707a8b2e2f36cf80583a4d0551776587a1bc8b06ddbab41c58fb
title: Actions par les utilisateurs récents
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/adminview_users_recent.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/adminview_users_recent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 97a1601ca5a6de7bde8b83ea7fab398e5a6234abe09c7179dfc20e9210842679
description: Use the Actions by Recent Users view to see which signed-in users were active in the past 24 hours.
---
[Passer au contenu principal](#main-content)

# Actions par les utilisateurs récents

La vue Actions par utilisateurs récents montre quels utilisateurs connectés ont été actifs sur Tableau Server au cours de dernières 24 heures. Ceci peut être utile si vous avez besoin d’effectuer des activités de maintenance et de savoir combien d’utilisateurs, et lesquels, seront concernés et ce qu’ils font sur Tableau Server.

La vue des utilisateurs Actifs, Récemment actifs et Inactifs qui sont actuellement connectés à Tableau Server. Pour cette vue, un utilisateur actif est un utilisateur qui a effectué une action au cours des 5 dernières minutes, un utilisateur récemment actif est un utilisateur qui a effectué une action au cours des 30 dernières minutes et un utilisateur inactif est un utilisateur qui a effectué une action il y a plus de 30 minutes. Les actions sont affichées dans la partie inférieure de la vue.

![Une table à deux sections. La première section contient une liste d’utilisateurs, leurs noms de sites associés et l’heure de leur dernière activité. La deuxième section affiche un nuage de points des actions des utilisateurs au fil du temps.](/tableau/current/fr-fr/server-linux/fr-fr/Img/adminview_recentuser.png)

Sélectionnez un utilisateur pour ne voir que les actions que cet utilisateur a effectuées récemment. Placez le curseur sur une action pour en voir les détails.

![L’infobulle indique le type d’action effectuée en dernier par un utilisateur et le moment où l’action s’est produite.](/tableau/current/fr-fr/server-linux/fr-fr/Img/adminview_user_recent01.png)