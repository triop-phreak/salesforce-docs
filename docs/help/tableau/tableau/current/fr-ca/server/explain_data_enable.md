---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a60d133bd29a4f987587bb53d6fe1ac3653f8b70783610fa5e67b697150fdac0
title: Désactiver ou activer Expliquer les données pour un site
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/explain_data_enable.md
canonical_url: https://help.tableau.com/current/server/fr-ca/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 03f98ef1957c1a9d6405186c0fb32f32f9d61dd0b503bf675b9922ebb1097dc8
description: Disable or enable Explain Data availability for a Tableau site.
products:
  - Tableau Server
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Désactiver ou activer Expliquer les données pour un site

La fonctionnalité Parlez aux données est activée pour les sites par défaut, mais les administrateurs Tableau peuvent la désactiver.

1. Accédez aux paramètres de site Général.
2. (Tableau Server uniquement) Dans la section Création Web, sélectionnez Autoriser les utilisateurs à modifier les classeurs dans leur navigateur.
3. Dans la section Disponibilité d’Expliquer les données, choisissez parmi ces options :
    
    - Activer permet aux utilisateurs Creator et Explorer dotés des autorisations appropriées d’exécuter Expliquer les données en mode de modification. Permet à tous les utilisateurs disposant des autorisations appropriées d’exécuter Expliquer les données lorsqu’il est activé pour le mode d’affichage.
    - Désactiver empêche tous les utilisateurs d’exécuter Expliquer les données ou d’accéder aux paramètres d’Expliquer les données dans les classeurs.
4. Dans Tableau Cloud et Tableau Server 2023.3 et versions ultérieures, pour utiliser Expliquer les données :
    
    - Dans la section Disponibilité du guide des données, sélectionnez Afficher. Pour plus d’informations sur le guide des données, consultez [Explorer les tableaux de bord avec le Guide des données](https://help.tableau.com/current/server/fr-ca/data_guide.htm).