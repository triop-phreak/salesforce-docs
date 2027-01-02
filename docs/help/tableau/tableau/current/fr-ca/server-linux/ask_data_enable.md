---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4444026b3d43850dfdf87eb1353065ee34cee549942822735218f83ba29946dd
title: Activer ou désactiver Parlez aux données pour un site
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/ask_data_enable.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/ask_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 00e726ef9e514e9cdd40d07c9f16e319f34820f54286f9b5dbeced96866e104d
description: Changements importants apportés à Parlez aux données et Métriques
products:
  - Tableau Server
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Activer ou désactiver Parlez aux données pour un site

**Changements importants apportés à Parlez aux données et Métriques**

Les fonctionnalités Parlez aux données et Métriques de Tableau ont été retirées dans Tableau Cloud février 2024 et dans Tableau Server version 2024.2. Grâce aux progrès des technologies du langage naturel, nous développons une interface améliorée qui permettra de poser plus facilement des questions sur vos données et de rester au courant des changements. Pour plus d’informations, consultez [Comment Tableau AI et Tableau Pulse réinventent les expériences liées aux données.](https://www.tableau.com/fr-ca/blog/tableau-pulse-and-tableau-gpt)

La fonctionnalité Parlez aux données est activée pour les sites par défaut, mais les administrateurs Tableau peuvent la désactiver.

1. Accédez aux paramètres de site Général.
2. (Tableau Server uniquement) Dans la section Création Web, sélectionnez Autoriser les utilisateurs à modifier les classeurs dans leur navigateur.
3. Dans la section Disponibilité de la fonctionnalité « Parlez aux données », choisissez parmi ces options :
    
    - Activé permet de créer des loupes Parlez aux données pour toutes les sources de données publiées.
    - Désactivé masque Parlez aux données sur tout le site, tout en préservant les informations sur les loupes précédemment créées afin qu’elles puissent être restaurées suite à une réactivation de Parlez aux données.

**Remarque :** depuis la version 2019.4.5, les administrateurs Tableau Server peuvent configurer si la fonctionnalité Parlez aux données est activée ou non par défaut.