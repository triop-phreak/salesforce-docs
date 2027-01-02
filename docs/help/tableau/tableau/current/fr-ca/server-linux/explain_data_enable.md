---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 64b267d82f1f48372c05aa403d0be8289441044e54fbfd4ae0d9327a37ad65c5
title: Désactiver ou activer Expliquer les données pour un site
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/explain_data_enable.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed02e9a8e57fcfb485adf1a409dce5b37fc32363d39cd7db70a1598f3ecf450f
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
    
    - Dans la section Disponibilité du guide des données, sélectionnez Afficher. Pour plus d’informations sur le guide des données, consultez [Explorer les tableaux de bord avec le Guide des données](https://help.tableau.com/current/server-linux/fr-ca/data_guide.htm).