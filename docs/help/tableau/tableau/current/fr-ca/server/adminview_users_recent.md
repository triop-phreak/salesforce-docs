---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 43e3327d393322918e61e5bd6986bb7fd855744617023c90bb4bec90e19e3f18
title: Actions par utilisateurs récents
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/adminview_users_recent.md
canonical_url: https://help.tableau.com/current/server/fr-ca/adminview_users_recent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fc6bdddf6a6f1397e0889456703e6fa21a5b4e8449e0e3f34d99cd5030d2e696
description: Use the Actions by Recent Users view to see which signed-in users were active in the past 24 hours.
---
[Passer au contenu principal](#main-content)

# Actions par utilisateurs récents

La vue Actions par utilisateurs récents montre quels utilisateurs connectés ont été actifs sur Tableau Server au cours des dernières 24 heures. Ceci peut être utile si vous avez besoin d’effectuer des activités de maintenance et de savoir combien d’utilisateurs, et lesquels, seront concernés et ce qu’ils font sur Tableau Server.

La vue des utilisateurs Actifs, Récemment actifs et Inactifs qui sont actuellement connectés à Tableau Server. Pour cette vue, un utilisateur actif est un utilisateur qui a effectué une action au cours des 5 dernières minutes, un utilisateur récemment actif est un utilisateur qui a effectué une action au cours des 30 dernières minutes, et un utilisateur inactif est un utilisateur qui a effectué une action il y a plus de 30 minutes. Les actions sont affichées dans la partie inférieure de la vue.

![Une table à deux sections. La première section contient une liste d’utilisateurs, leurs noms de sites associés et l’heure de leur dernière activité. La deuxième section affiche un nuage de points des actions des utilisateurs au fil du temps.](/tableau/current/fr-ca/server/fr-ca/Img/adminview_recentuser.png)

Sélectionnez un utilisateur pour ne voir que les actions que cet utilisateur a effectuées récemment. Pointez le curseur sur une action pour en voir les détails.

![L’infobulle affiche le type d’action effectuée en dernier par un utilisateur et le moment où l’action s’est produite.](/tableau/current/fr-ca/server/fr-ca/Img/adminview_user_recent01.png)