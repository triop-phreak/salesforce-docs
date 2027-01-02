---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 308ec8ab59213e6dce45dbc7276f544725c002319c4174bd202261eb40bc284e
title: Ajouter des tables à la connexion
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/ipa_vconn_add_tables.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/ipa_vconn_add_tables.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 291ac6ea9e4b6e851a2693e51a71c4a0a0758595d917aab831ee3c95d368c902
description: Quick help on adding tables to a virtual connection and setting table mode.
products:
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# Ajouter des tables à la connexion

Dans l’onglet Tables :

Ajouter des tables à la connexion

**Ajouter des tables**

Choisissez une option :

- Sur la gauche, sous **Tables**, double-cliquez sur des noms de table ou sélectionnez-les et faites-les glisser vers le volet **Tables** sur la droite. Incluez une table des droits, si vous en utilisez une.
- Sélectionnez ![Nouveau bouton SQL personnalisé](/tableau/current/fr-fr/server-linux/fr-fr/Img/ipa_New_Custom_SQL_btn.png) pour créer un schéma de table personnalisé, ou sélectionnez Convertir en SQL personnalisé sur une table existante et utilisez-la comme point de départ pour SQL personnalisé.

Sélectionnez ![Icône d’actualisation des données dans la barre d’outils de l’éditeur de connexion virtuelle](/tableau/current/fr-fr/server-linux/fr-fr/Img/ipa_vconns_refresh_icon.png)pour obtenir les données les plus récentes de la base de données pour toutes les connexions.

**Afficher et modifier les détails de la table**

1. Sélectionnez une table dans l’onglet Tables.
2. Dans la section Détails de la table, sélectionnez une valeur de colonne pour apporter des modifications telles que masquer ou renommer une colonne, ou modifier le type de données.

Sélectionnez le mode En direct ou Extrait pour les tables

Définissez des tables individuelles sur le mode En direct ou Extrait :

- En direct uniquement : les tables sont interrogées directement à partir de la base de données. (« En direct » est le paramètre par défaut.)
- Extraits uniquement : les tables sont extraites et enregistrées dans Tableau.

Sous Tables, sélectionnez la ou les tables dont vous souhaitez modifier le mode et sélectionnez Actions, et Activer le mode En direct ou Activer le mode Extrait.

- Sélectionnez Créer des extraits en attente pour créer des extraits, ou Actualiser tous les extraits pour les actualiser après la création.
- Sélectionnez le menu Actions d’une table (...) > Paramètres d’extrait pour configurer l’extrait pour une actualisation incrémentielle.
- Vous pouvez planifier des actualisations d’extraits sur la page de connexion virtuelle après avoir publié la connexion.  
    [Lire la rubrique Actualisation d’extrait](https://help.tableau.com/current/server-linux/fr-fr/dm_vconn_extract.htm)

Définir l’état de visibilité d’une table

Utilisez la bascule Visibilité pour afficher ou masquer les tables des utilisateurs.

![Une coche signifie « afficher »](/tableau/current/fr-fr/server-linux/fr-fr/Img/ipa_vconn_check_mark_show.png) Les utilisateurs peuvent voir les données de la table. Créez une stratégie pour régir les données que les utilisateurs peuvent voir. (« Visible » est le paramètre par défaut.)

![X signifie « masquer »](/tableau/current/fr-fr/server-linux/fr-fr/Img/ipa_vconn_x_hide.png) Les utilisateurs ne peuvent pas voir les données de la table. Vous pouvez utiliser des tables masquées dans une stratégie de données et comme table des droits.

Examiner les détails d’une table

Sélectionnez une table en haut de l’onglet Tables pour afficher ses détails ci-dessous.

Changez les informations de la table que vous voyez à l’aide de ces icônes :

![L’icône de balise représente le type de données de la colonne.](/tableau/current/fr-fr/server-linux/fr-fr/Img/ipa_Tag_16px_medium.png) Type de données pour chaque colonne.

![L’icône de table représente les échantillons de données de colonne.](/tableau/current/fr-fr/server-linux/fr-fr/Img/ipa_Table_16px_medium.png) Échantillons de données pour chaque colonne.

![L’icône de profil représente la plage de valeurs de la colonne.](/tableau/current/fr-fr/server-linux/fr-fr/Img/ipa_Panes_show_16px_medium.png) Plage de valeurs dans un histogramme pour chaque colonne sélectionnée.

**Clip rapide** : Affichez les détails de votre table.

Your browser does not support the video tag.

Consultez Clés liées en cliquant sur ![icône de table](/tableau/current/fr-fr/server-linux/fr-fr/Img/ipa_Table_16px_medium.png) pour voir quelles colonnes sont liées à d’autres tables. Les clés liées n’affichent uniquement lorsque les bases de données contiennent des informations de clé primaire et étrangère.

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

[Lire la rubrique Connexions virtuelles](https://help.tableau.com/current/server-linux/fr-fr/dm_vconn_create_conn.htm)

## Tâches connexes

[À propos de l’éditeur de connexion virtuelle](https://help.tableau.com/current/server-linux/fr-fr/ipa_vconn_about_editor.htm)

[À propos des stratégies de données](https://help.tableau.com/current/server-linux/fr-fr/ipa_vconn_about_data_policy.htm)

[Créer et tester des politiques de données](https://help.tableau.com/current/server-linux/fr-fr/ipa_vconn_create_data_policy.htm)

Vous ne trouvez pas ce dont vous avez besoin ?

Consultez [toute l’aide de Tableau](https://www.tableau.com/fr-fr/support/help) en ligne