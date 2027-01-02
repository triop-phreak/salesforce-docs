---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e84c2dcd325f15be94c7ac3a542ed779ae72d20a9abbe968f61f1f1c0a9455c9
title: Désactiver ou activer Explique-moi les données pour un site
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/explain_data_enable.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c39148217e5c19166867a4ba891d7c34de5d33e37c98bd0ba85a1ace8ef98220
description: Disable or enable Explain Data availability for a Tableau site.
products:
  - Tableau Server
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Désactiver ou activer Explique-moi les données pour un site

La fonctionnalité Parlez aux données est activée pour les sites par défaut, mais les administrateurs Tableau peuvent la désactiver.

1. Accédez aux paramètres de site Général.
2. (Tableau Server uniquement) Dans la section Création Web, sélectionnez Autoriser les utilisateurs à modifier les classeurs dans leur navigateur.
3. Dans la section Disponibilité d’Explique-moi les données, choisissez parmi ces options :
    
    - L’option Activer permet aux utilisateurs Creator et Explorer dotés des autorisations appropriées d’exécuter Explique-moi les données en mode de modification. Permet à tous les utilisateurs disposant des autorisations appropriées d’exécuter Explique-moi les données lorsqu’il est activé pour le mode d’affichage.
    - L’option Désactiver empêche tous les utilisateurs d’exécuter Explique-moi les données ou d’accéder aux paramètres d’Explique-moi les données dans les classeurs.
4. Dans Tableau Cloud et Tableau Server 2023.3 et ultérieur, pour utiliser la fonction Explique-moi les données :
    
    - Dans la section Disponibilité du Guide des données, sélectionnez Montrer. Pour plus d’informations sur le Guide des données, consultez [Explorer les tableaux de bord avec le Guide des données](https://help.tableau.com/current/pro/desktop/fr-fr/data_guide.htm).