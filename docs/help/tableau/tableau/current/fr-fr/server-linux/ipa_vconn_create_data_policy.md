---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e25ccfd8cae41931a1fd0c62aaf1408cda5dc3dc2b5f715fe3560596349fad7a
title: Créer et tester des politiques de données
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/ipa_vconn_create_data_policy.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/ipa_vconn_create_data_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db2d9323ae2b858db21f027c0ec905ef638a4b451d523bf4ca32b62bd188b7ad
description: Quick help on creating and testing data policies in a virtual connection.
products:
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# Créer et tester des politiques de données

Utilisez une stratégie de données pour filtrer les données dans les vues, sources de données ou flux utilisant la connexion virtuelle. Utilisez une colonne dans une table de stratégie ou une table des droits pour filtrer les données uniquement sur ce qu’un utilisateur doit voir.

- **Table de stratégie** - tables qui sont filtrées.
- **Colonne de stratégie** - colonne utilisée pour filtrer les données.
- **Table des droits** - table qui comporte une colonne que vous pouvez utiliser pour filtrer les données. À utiliser lorsque les tables de stratégie n’incluent pas de colonne de stratégie.

Ajouter des tables à la stratégie

Pour créer une stratégie des données :

1. Cliquez ![sur le bouton Créer une nouvelle stratégie](/tableau/current/fr-fr/server-linux/fr-fr/Img/ipa_Create_New_Policy_btn.png)
2. Cliquez sur le nom par défaut dans l’onglet pour renommer la stratégie.
3. Double-cliquez sur le nom de la table dans le volet gauche pour ajouter des tables à la stratégie des données.

[Lire la rubrique en entier](https://help.tableau.com/current/server-linux/fr-fr/dm_vconn_create_conn.htm#select-tables-to-include-in-the-connection)

Mapper les colonnes de table

Pour chaque table de stratégie, mappez une colonne de la table de stratégie à une colonne de stratégie ou à une table des droits.

### Mapper à une colonne de stratégie

1. Cliquez sur ![Le bouton Ajouter une colonne à la carte.](/tableau/current/fr-fr/server-linux/fr-fr/Img/ipa_vconn_add_col_map_btn.png) pour ajouter une ou plusieurs colonnes qui serviront à filtrer les données.
2. Nommez la colonne de stratégie. Vous utiliserez ce nom dans la condition de stratégie.
3. Pour chaque table de stratégie, utilisez le menu déroulant pour sélectionner la colonne de table qui correspond à la colonne de stratégie.
4. Répétez ce processus pour autant de colonnes de stratégie que vous souhaitez utiliser dans la condition de stratégie.

**Clip rapide :** mappez une colonne de table à une colonne de stratégie et écrivez une condition de stratégie qui filtre les factures par représentant commercial.

Your browser does not support the video tag.

[Lire la rubrique en entier](https://help.tableau.com/current/server-linux/fr-fr/dm_vconn_create_rlspolicy.htm#filter-with-a-policy-column-from-a-policy-table)

### Mappage avec une table des droits

1. Sélectionnez la table des droits, faites-la glisser vers la droite et déposez-la sur Ajouter en tant que Table des droits. Vous pouvez utiliser une table à partir de n’importe quelle connexion ou base de données comme table des droits centrale qui sécurise les tables dans de nombreuses autres bases de données.
2. Pour chaque table de stratégie, cliquez sur le menu déroulant et sélectionnez les colonnes pour mapper la table de stratégie à la table des droits.

**Clip rapide :** mappez une table des droits (avec les colonnes EmployeeId et Full Name) aux colonnes de la table de stratégie et écrivez une condition de stratégie pour la stratégie des données.

Your browser does not support the video tag.

[Lire la rubrique en entier](https://help.tableau.com/current/server-linux/fr-fr/dm_vconn_create_rlspolicy.htm#filter-with-policy-column-from-an-entitlement-table)

Écrire une condition de stratégie

Une condition de stratégie est un calcul qui utilise souvent une fonction utilisateur pour définir l’accès au niveau des lignes. En savoir plus sur les [Fonctions utilisateur](https://help.tableau.com/current/pro/desktop/fr-fr/functions_functions_user.htm) dans l’aide en ligne.

Condition de stratégie :

- Est requis dans une stratégie de données.
- Doit être évaluée sur vrai ou faux.
- Affiche les lignes lorsque la condition de stratégie est vraie.

Exemple :

`FULLNAME() = [EmployeeName]`

[Lire la rubrique en entier](https://help.tableau.com/current/server-linux/fr-fr/dm_vconn_create_rlspolicy.htm#write-a-policy-condition)

Tester votre stratégie de données en utilisant Afficher en tant qu’utilisateur

Testez votre stratégie pour voir les données telles que l’utilisateur les voit et assurez-vous que votre stratégie fonctionne comme prévu.

1. Sélectionner une table.
2. Dans la section Détails de la table, sélectionnez ![Une case à cocher intitulée « Avec politique appliquée ».](/tableau/current/fr-fr/server-linux/fr-fr/Img/ipa_vconns_with_policy_applied.png)
3. Cliquez sur l’option Afficher en tant qu’utilisateur, puis sélectionnez un Groupe (facultatif) et un Utilisateur.
4. Vérifiez que la stratégie affiche les données correctes pour cet utilisateur dans les détails de la table.
5. Répétez l’opération pour d’autres utilisateurs selon les besoins.

[Lire la rubrique en entier](https://help.tableau.com/current/server-linux/fr-fr/dm_vconn_test_preview.htm)

Publier la connexion et définir les autorisations

### Enregistrer un brouillon ou publier une connexion

Votre connexion est automatiquement enregistrée en tant que brouillon pendant que vous travaillez. Enregistrez manuellement le brouillon en cliquant sur ![Icône Enregistrer](/tableau/current/fr-fr/server-linux/fr-fr/Img/ipa_Save_16px_medium.png).

Pour partager une nouvelle connexion virtuelle avec d’autres utilisateurs, vous devez la publier.

1. Cliquez sur ![Bouton Publier](/tableau/current/fr-fr/server-linux/fr-fr/Img/ipa_vconn_publish_btn.png) dans l’angle supérieur droit de l’éditeur.
2. Saisissez un nom pour la connexion dans le champ Nom.
3. Sélectionnez un projet dans lequel enregistrer la connexion.
4. Clic ![Bouton Publier](/tableau/current/fr-fr/server-linux/fr-fr/Img/ipa_vconn_publish_btn.png)

Lorsque vous modifiez une connexion existante, elle reste disponible pour les utilisateurs dans son état de publication actuel.

- Pour enregistrer les mises à jour apportées à un brouillon, cliquez sur ![Icône Enregistrer](/tableau/current/fr-fr/server-linux/fr-fr/Img/ipa_Save_16px_medium.png).
- Pour rendre la connexion mise à jour disponible pour les utilisateurs, cliquez sur ![le bouton Publier](/tableau/current/fr-fr/server-linux/fr-fr/Img/ipa_vconn_publish_btn.png)

### Définir des autorisations de manière à ce que d’autres personnes puissent utiliser la connexion

Vous avez publié la connexion et vous êtes prêt à autoriser d’autres personnes à l’utiliser. Pour ce faire, définissez la fonctionnalité Connexion sur Autorisé.

1. Accédez à la connexion virtuelle.
2. Ouvrez le menu Actions (...) et cliquez sur Autorisations.
3. Cochez la case sous l’icône Connexion afin que la connexion soit autorisée pour tous les utilisateurs.
    
    ![Case à cocher Fonctionnalité de connexion sous Règles d’autorisation](/tableau/current/fr-fr/server-linux/fr-fr/Img/ipa_vconn_connect_capability.png)
4. Cliquez sur Enregistrer.

[Lire la rubrique consacrée à la publication et aux autorisations](https://help.tableau.com/current/server-linux/fr-fr/dm_vconn_publish_save.htm)

## Tâches connexes

[À propos de l’éditeur de connexion virtuelle](https://help.tableau.com/current/server-linux/fr-fr/ipa_vconn_about_editor.htm)

[Ajouter des tables à la connexion](https://help.tableau.com/current/server-linux/fr-fr/ipa_vconn_add_tables.htm)

[À propos des stratégies de données](https://help.tableau.com/current/server-linux/fr-fr/ipa_vconn_about_data_policy.htm)

Vous ne trouvez pas ce dont vous avez besoin ?

Consultez [toute l’aide de Tableau](https://www.tableau.com/fr-fr/support/help) en ligne