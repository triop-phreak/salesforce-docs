---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dff81d2c382b2cc126f4b84c60d713d3bfed5fba04945998ac85ae829855e035
title: Activer ou désactiver Parlez aux données pour un site
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/ask_data_enable.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/ask_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b81232fbe77844718f882f17b184797105b153eda37f14a9128bb71a5360d48e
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