---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: acbdee47987c1ffc48d1b76b2e77995ac1e54e37b34e8744ed05b84f3ed77848
title: Source de données Abonnements
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/adminview_insights_subscriptions.md
canonical_url: https://help.tableau.com/current/online/fr-ca/adminview_insights_subscriptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d7c21d854502a3928285c6cef550565d939315c7d8aefee1fe8041898d453c6
description: Build custom views from the Subscriptions data source covering recipients, schedules, and job status.
---
[Passer au contenu principal](#main-content)

# Source de données Abonnements

La source de données Abonnements fournit des détails sur les abonnements du site, y compris le nom du créateur et du destinataire, l’élément de contenu, l’état de la tâche et les programmations. Les administrateurs de site peuvent utiliser ces données pour améliorer l’expérience de visualisation des utilisateurs qui accèdent au contenu par le biais d’abonnements.

À partir de février 2024, la source de données Abonnements inclut les informations sur Tableau Pulse pour votre site. Les champs « Subscriber Group Name » et « Subscriber Group LUID » ont été inclus dans le dossier « User ». Ces champs affichent le nom du groupe et le LUID d’un utilisateur lorsqu’il suit une métrique en tant que membre d’un groupe.

## Créer des vues personnalisées

Si vous êtes un administrateur de site ou qu’un accès au projet Admin Insights vous a été accordé, vous pouvez accéder aux sources de données Admin Insights directement depuis Tableau Cloud à l’aide de la création Web ou de Tableau Desktop pour créer des vues personnalisées. Pour plus d’informations sur la connexion aux sources de données Admin Insights, consultez [Utiliser Admin Insights pour créer des vues personnalisées](https://help.tableau.com/current/online/fr-ca/adminview_insights.htm).

### Exemple : À quelle fréquence les utilisateurs reçoivent-ils des abonnements?

Procédez comme suit pour créer une vue qui affiche la fréquence à laquelle les utilisateurs reçoivent des abonnements.

1. Connectez-vous aux sources de données Abonnements et Événements TS.
2. Sélectionnez Données > Modifier les relations de combinaison.
3. Dans la boîte de dialogue Relations de combinaison, définissez la source de données principale sur Abonnements, puis cochez la case d’option Personnaliser.
4. Cliquez sur Ajouter.
5. Dans la boîte de dialogue Ajouter/Modifier un mappage de champ, mappez le champ Subscriber Email au champ Actor User Name et cliquez sur OK.
6. Cliquez sur OK pour quitter la boîte de dialogue Relations de combinaison.
7. Dans le volet Données, faites glisser Subscriber Email, Subject et Last Sent (Local) vers l’étagère Lignes.
8. Dans le volet Données, faites glisser le champ Number of Events vers l’étagère Colonnes.
9. Vérifiez que les champs Item LUID, Item Type et Actor User Name sont les champs de liaison dans le volet Données. Si vous voyez des liens brisés, cliquez sur l’icône à côté du nom du champ pour relier les deux sources de données.
10. Dans le volet Données, faites glisser le champ Subscription Status vers Couleur sur la fiche Repères.

### Exemple : Quelles sont les métriques Pulse les plus populaires?

Suivez les étapes ci-après pour créer une vue qui affiche les métriques Tableau Pulse les plus populaires.

1. Connectez-vous à la source de données Abonnements.
2. Dans le volet Données, faites glisser le champ Item Type vers l’étagère Filtres et cochez la case Métrique dans la .boîte de dialogue.
3. Faites glisser les champs Item LUID et Item Name vers l’étagère Lignes.
4. Faites glisser le champ CNT (Subscriber User LUID) vers l’étagère Colonnes.
5. Dans la barre d’outils, cliquez sur le bouton Trier par ordre décroissant pour trier l’axe des X.
    
    **Remarque :** La visualisation affiche les utilisateurs abonnés individuellement. Pour afficher les utilisateurs abonnés par groupe, utilisez les champs « Subscriber Group Name » et « Subscriber Group LUID ».
6. Dans le menu, cliquez sur Analyse > Créer un champ calculé.
    
    1. Nom :
        
        Is Group Follow
    2. Calcul :
        
        NOT ISNULL(Subscriber Group LUID)
7. Dans le volet Données, faites glisser le champ Is Group Follow vers Couleur sur la fiche Repères.
8. Faites glisser le champ Subscriber Group Name vers Détails sur la fiche Repères.
    
    > [!TIP]
    > 
    > **Conseil :** Comprendre quels utilisateurs ont eux-mêmes choisi de suivre une métrique plutôt que d’avoir été ajoutés par d’autres, peut aider à identifier quelles métriques sont naturellement populaires.
9. Dans le menu, cliquez sur Analyse > Créer un champ calculé.
    
    1. Nom :
        
        User Self-Followed
    2. Calcul :
        
        NOT \[Is Group Follow\] AND \[Created By User Email\] <> \[Subscriber Email\]
10. Depuis le volet Données, faites glisser le champ User Self-Followed vers Couleur sur la fiche Repères.

## Mieux exploiter vos données

À l’aide de Tableau Prep, vous pouvez lier la source de données Abonnements à d’autres sources de données Admin Insights sur les champs suivants pour accroître la visibilité de votre site. Si vous analysez des données de plusieurs sites Tableau Cloud, vous devez également effectuer une jointure selon la condition « Site LUID = Site LUID ».

- Liez les abonnements aux événements TS selon la condition « Subscriber Email = Actor User Name »

Pour plus d’informations, consultez [Agréger, lier ou réunir des données](https://help.tableau.com/current/prep/fr-ca/prep_combine.htm) dans l’Aide de Tableau Prep.

## Schéma de données

Le tableau suivant répertorie les champs inclus dans la source de données Abonnements. Chaque ligne de données correspond à une combinaison d’abonnement et de destinataire.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Dossier</th><th>Nom du champ</th><th>Type</th><th>Description</th></tr><tr><td rowspan="5">Content</td><td>Item LUID</td><td>Chaîne</td><td>Le LUID de l’élément inclus dans l’abonnement</td></tr><tr><td>Item Type</td><td>Chaîne</td><td>Le type d’élément inclus dans l’abonnement, par exemple un classeur ou une vue.</td></tr><tr><td>Item Name</td><td>Chaîne</td><td>Nom d’affichage de l’élément inclus dans l’abonnement</td></tr><tr><td>Item Owner Email</td><td>Chaîne</td><td>Adresse de courriel du propriétaire de l’élément</td></tr><tr><td>Item Hyperlink</td><td>Chaîne</td><td>URL complète de l’élément sur le site</td></tr><tr><td rowspan="14">Subscription</td><td>Data Conditions</td><td>Chaîne</td><td>La condition dans laquelle les abonnements sont envoyés, par exemple, Systématiquement, ou Lorsque les données sont disponibles</td></tr><tr><td>Has Image Attached</td><td>Booléen</td><td>Indique si une image est jointe au courriel d’abonnement</td></tr><tr><td>Has PDF Attached</td><td>Booléen</td><td>Indique si un PDF est joint au courriel d’abonnement</td></tr><tr><td>Is Extract Refresh Triggered</td><td>Booléen</td><td>Indique si l’extrait de données associé à l’abonnement a été actualisé</td></tr><tr><td>Schedule LUID</td><td>Chaîne</td><td>Le LUID de la programmation</td></tr><tr><td>Schedule Name</td><td>Chaîne</td><td>Nom de la programmation</td></tr><tr><td>Subject</td><td>Chaîne</td><td>L’objet de l’abonnement</td></tr><tr><td>Subscription LUID</td><td>Chaîne</td><td>Le LUID de l’abonnement</td></tr><tr><td>Subscription Status</td><td>Chaîne</td><td>Statut de l’abonnement, par exemple Actif ou Suspendu.</td></tr><tr><td>Subscription ID</td><td>Nombre</td><td>Le ID de l’abonnement</td></tr><tr><td>Created At</td><td>Date-heure</td><td>Date et heure de création de l’abonnement, en UTC</td></tr><tr><td>Created At (Local)</td><td>Date-heure</td><td>Date et heure de création de l’abonnement, ajustées suivant le paramètre Fuseau horaire.</td></tr><tr><td>Last Sent</td><td>Date-heure</td><td>Date et heure du dernier envoi de l’abonnement, en UTC</td></tr><tr><td>Last Sent (Local)</td><td>Date-heure</td><td>Date et heure du dernier envoi de l’abonnement, ajustées suivant le paramètre Fuseau horaire.</td></tr><tr><td rowspan="6">User</td><td>Created By User Email</td><td>Chaîne</td><td>Adresse de courriel de l’utilisateur qui a créé l’abonnement</td></tr><tr><td>Created By User LUID</td><td>Chaîne</td><td>Le LUID de l’utilisateur qui a créé l’abonnement</td></tr><tr><td>Subscriber Email</td><td>Chaîne</td><td>L’adresse de courriel de l’utilisateur recevant l’abonnement</td></tr><tr><td>Subscriber User LUID</td><td>Chaîne</td><td>Le LUID de l’utilisateur recevant l’abonnement</td></tr><tr><td>Subscriber Group Name</td><td>Chaîne</td><td>Si l’utilisateur suit une métrique dans le cadre d’un groupe, le nom du groupe.</td></tr><tr><td>Subscriber Group LUID</td><td>Chaîne</td><td>Si l’utilisateur suit une métrique dans le cadre d’un groupe, le LUID du groupe.</td></tr><tr><td rowspan="6">Schedule</td><td>Day of Month</td><td>Chaîne</td><td>Jour du mois où cette programmation sera exécutée</td></tr><tr><td>Day of Week</td><td>Chaîne</td><td>Jour de la semaine où cette programmation sera exécutée</td></tr><tr><td>Schedule Type</td><td>Chaîne</td><td>Indique si la programmation s’exécute sur une base horaire, quotidienne, hebdomadaire ou mensuelle.</td></tr><tr><td>Minute Interval</td><td>Chaîne</td><td>Fréquence d’exécution de la programmation, en minutes.</td></tr><tr><td>Start At Minute</td><td>Chaîne</td><td>Heure du jour de début de la programmation</td></tr><tr><td>End At Minute</td><td>Chaîne</td><td>Heure du jour de fin de la programmation</td></tr><tr><td rowspan="6">Task</td><td>Task LUID</td><td>Chaîne</td><td>Le LUID de la tâche</td></tr><tr><td>Task ID</td><td>Nombre</td><td>L’ID de la tâche</td></tr><tr><td>Task Type</td><td>Chaîne</td><td>Le type de tâche en arrière-plan associé à cette tâche, par exemple un extrait, un abonnement ou une actualisation Bridge.</td></tr><tr><td>Consecutive Failure Count</td><td>Nombre</td><td>Nombre d’échecs de la tâche</td></tr><tr><td>Historical Queue Time</td><td>Nombre</td><td>Durée de la tâche dans la file d’attente, en secondes.</td></tr><tr><td>Historical Run Time</td><td>Nombre</td><td>Durée d’exécution de la tâche, en secondes. N’inclut pas la file d’attente.</td></tr><tr><td rowspan="4">-</td><td>Admin Insights Published At</td><td>Date-heure</td><td>Date et heure de la dernière publication de la source de données Admin Insights, en UTC</td></tr><tr><td>Number of Recipients</td><td>Nombre</td><td>Nombre de valeurs distinctes de destinataires</td></tr><tr><td>Number of Subscriptions</td><td>Nombre</td><td>Nombre de valeurs distinctes d’abonnements</td></tr><tr><td>Timezone</td><td>Chaîne</td><td>Spécifie le fuseau horaire pour l’affichage des dates. Ce champ représente une valeur entière utilisée pour déterminer le nombre d’heures décalées par rapport à l’heure UTC. Il n’applique pas les ajustements de l’heure d’été.</td></tr></tbody></table>