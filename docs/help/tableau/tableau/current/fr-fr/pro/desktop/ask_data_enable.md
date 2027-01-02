---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f234b670cb5363e800e59a000d11d8c4beb670829b68987f57e15d6c4748eac3
title: Activer ou désactiver Parlez aux données pour un site
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/ask_data_enable.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/ask_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b8db42e8b877a723a7c0719c226d216480feeafe7b366a79356d235dac8b685d
description: Changements importants à venir pour les fonctionnalités Parlez aux données et Métriques
products:
  - Tableau Server
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Activer ou désactiver Parlez aux données pour un site

**Changements importants à venir pour les fonctionnalités Parlez aux données et Métriques**

Les fonctionnalités Parlez aux données et Métriques de Tableau seront supprimées de Tableau Cloud en février 2024 et de Tableau Server version 2024.2. Grâce aux progrès des technologies du langage naturel, nous développons une interface améliorée qui permettra de poser plus facilement des questions sur vos données et de rester au courant des changements. Pour plus d’informations, voir [Comment Tableau AI et Tableau Pulse réinventent l’expérience des données.](https://www.tableau.com/fr-fr/blog/tableau-pulse-and-tableau-gpt)

La fonctionnalité Parlez aux données est activée pour les sites par défaut, mais les administrateurs Tableau peuvent la désactiver.

1. Accédez aux paramètres de site Général.
2. (Tableau Server uniquement) Dans la section Création Web, sélectionnez Autoriser les utilisateurs à modifier les classeurs dans leur navigateur.
3. Dans la section Disponibilité de la fonctionnalité « Parlez aux données », choisissez parmi ces options :
    
    - Activé permet de créer des loupes Parlez aux données pour toutes les sources de données publiées.
    - Désactivé masque Parlez aux données sur tout le site, tout en préservant les informations sur les loupes précédemment créées afin qu’elles puissent être restaurées suite à une réactivation de Parlez aux données.