---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 05d104fd8afc42a57105cecc870f87ea091d8592233b06440531ca3077b2f211
title: Actions par les utilisateurs récents
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/adminview_users_recent.md
canonical_url: https://help.tableau.com/current/server/fr-fr/adminview_users_recent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c71950438b8dbd115570d252d29a2ede5ee631a896ec92f79faee140a0f16208
description: Use the Actions by Recent Users view to see which signed-in users were active in the past 24 hours.
---
[Passer au contenu principal](#main-content)

# Actions par les utilisateurs récents

La vue Actions par utilisateurs récents montre quels utilisateurs connectés ont été actifs sur Tableau Server au cours de dernières 24 heures. Ceci peut être utile si vous avez besoin d’effectuer des activités de maintenance et de savoir combien d’utilisateurs, et lesquels, seront concernés et ce qu’ils font sur Tableau Server.

La vue des utilisateurs Actifs, Récemment actifs et Inactifs qui sont actuellement connectés à Tableau Server. Pour cette vue, un utilisateur actif est un utilisateur qui a effectué une action au cours des 5 dernières minutes, un utilisateur récemment actif est un utilisateur qui a effectué une action au cours des 30 dernières minutes et un utilisateur inactif est un utilisateur qui a effectué une action il y a plus de 30 minutes. Les actions sont affichées dans la partie inférieure de la vue.

![Une table à deux sections. La première section contient une liste d’utilisateurs, leurs noms de sites associés et l’heure de leur dernière activité. La deuxième section affiche un nuage de points des actions des utilisateurs au fil du temps.](/tableau/current/fr-fr/server/fr-fr/Img/adminview_recentuser.png)

Sélectionnez un utilisateur pour ne voir que les actions que cet utilisateur a effectuées récemment. Placez le curseur sur une action pour en voir les détails.

![L’infobulle indique le type d’action effectuée en dernier par un utilisateur et le moment où l’action s’est produite.](/tableau/current/fr-fr/server/fr-fr/Img/adminview_user_recent01.png)