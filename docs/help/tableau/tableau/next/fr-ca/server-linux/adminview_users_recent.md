---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b34f216bff31d9f21aa7d2f33a4b8815eea18ea37282d7068daf2cd19a876671
title: Actions par utilisateurs récents
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/adminview_users_recent.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/adminview_users_recent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 038c9246726ce1e99c33e7a5c2ce63f1e0583c62dc0513373580c515f0b783af
description: Use the Actions by Recent Users view to see which signed-in users were active in the past 24 hours.
---
[Passer au contenu principal](#main-content)

# Actions par utilisateurs récents

La vue Actions par utilisateurs récents montre quels utilisateurs connectés ont été actifs sur Tableau Server au cours des dernières 24 heures. Ceci peut être utile si vous avez besoin d’effectuer des activités de maintenance et de savoir combien d’utilisateurs, et lesquels, seront concernés et ce qu’ils font sur Tableau Server.

La vue des utilisateurs Actifs, Récemment actifs et Inactifs qui sont actuellement connectés à Tableau Server. Pour cette vue, un utilisateur actif est un utilisateur qui a effectué une action au cours des 5 dernières minutes, un utilisateur récemment actif est un utilisateur qui a effectué une action au cours des 30 dernières minutes, et un utilisateur inactif est un utilisateur qui a effectué une action il y a plus de 30 minutes. Les actions sont affichées dans la partie inférieure de la vue.

![Une table à deux sections. La première section contient une liste d’utilisateurs, leurs noms de sites associés et l’heure de leur dernière activité. La deuxième section affiche un nuage de points des actions des utilisateurs au fil du temps.](/tableau/next/fr-ca/server-linux/fr-ca/Img/adminview_recentuser.png)

Sélectionnez un utilisateur pour ne voir que les actions que cet utilisateur a effectuées récemment. Pointez le curseur sur une action pour en voir les détails.

![L’infobulle affiche le type d’action effectuée en dernier par un utilisateur et le moment où l’action s’est produite.](/tableau/next/fr-ca/server-linux/fr-ca/Img/adminview_user_recent01.png)