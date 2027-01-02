---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4fedeea5bf8125475fdbde366720be27519e1e501e096d195ba5eee2f419fb9a
title: Source de données Abonnements
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/adminview_insights_subscriptions.md
canonical_url: https://help.tableau.com/current/online/fr-fr/adminview_insights_subscriptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f962d143e86ac6bb1d2b3d882e92aefdce194655f041f4a22df58d190dccec2b
description: Build custom views from the Subscriptions data source covering recipients, schedules, and job status.
---
[Passer au contenu principal](#main-content)

# Source de données Abonnements

La source de données Abonnements fournit des détails complets concernant les abonnements sur le site, y compris le nom du créateur et du destinataire, l’élément de contenu, l’état du travail et les programmations. Les administrateurs de site peuvent utiliser ces données pour améliorer l’expérience de consultation des utilisateurs qui accèdent au contenu via des abonnements.

Depuis février 2024, la source de données Abonnements inclut des informations Tableau Pulse pour votre site. Les champs « Nom du groupe d’abonnés » et « LUID du groupe d’abonnés » ont été inclus dans le dossier Utilisateur. Ces champs affichent le nom du groupe et le LUID lorsqu’un utilisateur suit une métrique en tant que membre d’un groupe.

## Créer des vues personnalisées

Si vous êtes un administrateur de site, ou qu’un accès au projet Console Administrateur vous a été accordé, vous pouvez accéder aux sources de données Console Administrateur depuis Tableau Cloud à l’aide de la création Web ou de Tableau Desktop pour créer des vues personnalisées. Pour plus d’informations sur la connexion aux sources de données Console Administrateur, consultez [Utiliser la Console Administrateur pour créer des vues personnalisées](https://help.tableau.com/current/online/fr-fr/adminview_insights.htm).

### Exemple : à quelle fréquence les utilisateurs reçoivent-ils des abonnements ?

Suivez les étapes suivantes pour créer une vue qui affiche la fréquence à laquelle les utilisateurs reçoivent des abonnements.

1. Connectez-vous aux sources de données Abonnements et Événements TS.
2. Sélectionnez Données > Modifier les relations de combinaison.
3. Dans la boîte de dialogue Relations de combinaison définissez la source de données principale sur Abonnements et sélectionnez la case d’option Personnalisé.
4. Cliquez sur Ajouter.
5. Dans la boîte de dialogue Ajouter/Modifier un mappage de champ, mappez E-mail de l’abonné à Nom d’utilisateur de l’acteur, et cliquez sur OK.
6. Cliquez sur OK pour quitter la boîte de dialogue Relations de combinaison.
7. Depuis le volet Données, faites glisser E-mail de l’abonné, Objet et Envoyé en dernier (local) vers l’étagère Lignes.
8. Depuis le volet Données, faites glisser Nombre d’événements vers l’étagère Colonnes.
9. Vérifiez que LUID d’élément, Type d’élément et Nom d’utilisateur de l’acteur sont les champs de liaison dans le volet Données. Si vous voyez des liens brisés, cliquez sur l’icône à côté du nom du champ pour lier les deux sources de données.
10. Depuis le volet Données, faites glisser État de l’abonnement vers Couleur sur la fiche Repères.

### Exemple : quelles sont les métriques Pulse les plus populaires ?

Suivez les étapes suivantes pour créer une vue qui affiche les métriques Tableau Pulse les plus populaires.

1. Connectez-vous à la source de données Abonnements.
2. Dans le volet Données, faites glisser Type d’élément vers l’étagère Filtres et cochez la case Métrique dans la boîte de dialogue.
3. Faites glisser LUID de l’élément et Nom de l’élément vers l’étagère Lignes.
4. Faites glisser CNT(LUID de l’utilisateur abonné) vers l’étagère Colonnes.
5. Dans la barre d’outils, sélectionnez le bouton Trier par ordre décroissant pour trier l’axe X.
    
    **Remarque :** la visualisation affiche les utilisateurs abonnés individuellement. Pour afficher les utilisateurs abonnés par groupe, utilisez les champs « Nom du groupe d’abonnés » et « LUID du groupe d’abonnés ».
6. Dans le menu supérieur, cliquez sur Analyse > Créer un champ calculé.
    
    1. Nom :
        
        Is Group Follow
    2. Calcul :
        
        NOT ISNULL(Subscriber Group LUID)
7. Depuis le volet Données, faites glisser Est un abonné au groupe vers Couleur dans la fiche Repères.
8. Faites glisser Nom du groupe d’abonnés vers Détails sur la fiche Repères.
    
    > [!TIP]
    > 
    > **Conseil :** vous pourrez identifier les métriques naturellement populaires en comprenant quels utilisateurs ont choisi de suivre une métrique eux-mêmes plutôt que d’être ajoutés par d’autres.
9. Dans le menu supérieur, cliquez sur Analyse > Créer un champ calculé.
    
    1. Nom :
        
        User Self-Followed
    2. Calcul :
        
        NOT \[Is Group Follow\] AND \[Created By User Email\] <> \[Subscriber Email\]
10. Depuis le volet Données, faites glisser Auto-suivi par l’utilisateur vers Couleur dans la fiche Repères.

## Aller plus loin avec vos données

À l’aide de Tableau Prep, vous pouvez lier la source de données Abonnements à d’autres sources de données Console Administrateur sur les champs suivants pour obtenir plus de visibilité sur votre site. Si vous analysez des données de plusieurs sites Tableau Cloud, vous devez également effectuer une jointure sur « LUID du site = LUID du site ».

- Lisez les abonnements aux événements TS sur « E-mail de l’abonné = Nom d’utilisateur de l’acteur »

Pour plus d’informations, consultez [Agréger, lier ou réunir des données](https://help.tableau.com/current/prep/fr-fr/prep_combine.htm) dans l’Aide utilisateur de Tableau.

## Schéma de dates

La table suivante répertorie les champs inclus dans la source de données Abonnements. Chaque ligne de données correspond à une combinaison d’abonnement et de destinataire.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Dossier</th><th>Nom du champ</th><th>Type</th><th>Description</th></tr><tr><td rowspan="5">Content</td><td>Item LUID</td><td>Chaîne</td><td>Le LUID de l’élément inclus dans l’abonnement</td></tr><tr><td>Item Type</td><td>Chaîne</td><td>Le type d’élément inclus dans l’abonnement, soit un classeur soit une vue.</td></tr><tr><td>Item Name</td><td>Chaîne</td><td>Nom d’affichage de l’élément inclus dans l’abonnement</td></tr><tr><td>Item Owner Email</td><td>Chaîne</td><td>L’adresse e-mail du propriétaire de l’élément</td></tr><tr><td>Item Hyperlink</td><td>Chaîne</td><td>URL complète de l’élément sur le site</td></tr><tr><td rowspan="14">Subscription</td><td>Data Conditions</td><td>Chaîne</td><td>La condition pour laquelle les abonnements sont envoyés, soit toujours, soit lorsque les données sont disponibles</td></tr><tr><td>Has Image Attached</td><td>Booléen</td><td>Indique si une image est jointe à l’e-mail d’abonnement</td></tr><tr><td>Has PDF Attached</td><td>Booléen</td><td>Indique si un PDF est joint à l’e-mail d’abonnement</td></tr><tr><td>Is Extract Refresh Triggered</td><td>Booléen</td><td>Indique si l’extrait de données associé à l’abonnement a été actualisé</td></tr><tr><td>Schedule LUID</td><td>Chaîne</td><td>LUID de la programmation</td></tr><tr><td>Schedule Name</td><td>Chaîne</td><td>Nom de la programmation</td></tr><tr><td>Subject</td><td>Chaîne</td><td>Objet de l’abonnement</td></tr><tr><td>Subscription LUID</td><td>Chaîne</td><td>LUID de l’abonnement</td></tr><tr><td>Subscription Status</td><td>Chaîne</td><td>Statut de l’abonnement, soit Actif, soit Suspendu.</td></tr><tr><td>Subscription ID</td><td>Nombre</td><td>ID de l’abonnement</td></tr><tr><td>Created At</td><td>Date et heure</td><td>Date et heure de création de l’abonnement en heure UTC</td></tr><tr><td>Created At (Local)</td><td>Date et heure</td><td>Date et heure de création de l’abonnement, ajustées par le paramètre Fuseau horaire.</td></tr><tr><td>Last Sent</td><td>Date et heure</td><td>Date et heure du dernier envoi de l’abonnement en heure UTC</td></tr><tr><td>Last Sent (Local)</td><td>Date et heure</td><td>Date et heure du dernier envoi de l’abonnement, ajustées par le paramètre Fuseau horaire.</td></tr><tr><td rowspan="6">User</td><td>Created By User Email</td><td>Chaîne</td><td>Adresse e-mail de l’utilisateur qui a créé l’abonnement</td></tr><tr><td>Created By User LUID</td><td>Chaîne</td><td>LUID de l’utilisateur qui a créé l’abonnement</td></tr><tr><td>Subscriber Email</td><td>Chaîne</td><td>Adresse e-mail de l’utilisateur recevant l’abonnement</td></tr><tr><td>Subscriber User LUID</td><td>Chaîne</td><td>LUID de l’utilisateur recevant l’abonnement</td></tr><tr><td>Subscriber Group Name</td><td>Chaîne</td><td>Si l’utilisateur suit une métrique dans le cadre d’un groupe, le nom du groupe.</td></tr><tr><td>Subscriber Group LUID</td><td>Chaîne</td><td>Si l’utilisateur suit une métrique dans le cadre d’un groupe, le LUID du groupe.</td></tr><tr><td rowspan="6">Schedule</td><td>Day of Month</td><td>Chaîne</td><td>Jour du mois où cette programmation sera exécutée</td></tr><tr><td>Day of Week</td><td>Chaîne</td><td>Jour de la semaine où cette programmation sera exécutée</td></tr><tr><td>Schedule Type</td><td>Chaîne</td><td>Indique si la programmation est exécutée sur une base horaire, quotidienne, hebdomadaire ou mensuelle.</td></tr><tr><td>Minute Interval</td><td>Chaîne</td><td>Fréquence d’exécution de la programmation, en minutes.</td></tr><tr><td>Start At Minute</td><td>Chaîne</td><td>Heure de début de la programmation</td></tr><tr><td>End At Minute</td><td>Chaîne</td><td>Heure à laquelle la programmation se termine</td></tr><tr><td rowspan="6">Task</td><td>Task LUID</td><td>Chaîne</td><td>LUID de la tâche</td></tr><tr><td>Task ID</td><td>Nombre</td><td>ID de la tâche</td></tr><tr><td>Task Type</td><td>Chaîne</td><td>Type de tâche en arrière-plan associé à cette tâche, par exemple un extrait, un abonnement ou une actualisation Bridge.</td></tr><tr><td>Consecutive Failure Count</td><td>Nombre</td><td>Nombre d’échecs de cette tâche</td></tr><tr><td>Historical Queue Time</td><td>Nombre</td><td>Durée pendant laquelle la tâche a été mise en file d’attente, en secondes.</td></tr><tr><td>Historical Run Time</td><td>Nombre</td><td>Temps nécessaire à l’exécution de la tâche, en secondes. N’inclut pas le temps de file d’attente.</td></tr><tr><td rowspan="4">-</td><td>Admin Insights Published At</td><td>Date et heure</td><td>Date et heure de la dernière publication de la source de données Console Administrateur en heure UTC</td></tr><tr><td>Number of Recipients</td><td>Nombre</td><td>Nombre distinct de destinataires</td></tr><tr><td>Number of Subscriptions</td><td>Nombre</td><td>Nombre distinct d’abonnements</td></tr><tr><td>Timezone</td><td>Chaîne</td><td>Spécifie le fuseau horaire pour l’affichage des dates. Ce champ représente une valeur d’entier utilisée pour déterminer le nombre d’heures de décalage par rapport à l’heure UTC. Il ne tient pas compte des ajustements d’heure d’été.</td></tr></tbody></table>