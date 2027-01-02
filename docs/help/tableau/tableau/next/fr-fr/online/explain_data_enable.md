---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3ebe76645e5786b6396c7a5d046abb88f25ffd02f38e2dbeb78fa81b3340bdb3
title: Désactiver ou activer Explique-moi les données pour un site
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/online/explain_data_enable.md
canonical_url: https://help.tableau.com/v0.0/online/fr-fr/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c829d8de4936c450f029ae89fc18f5bb7d491d892ab31dcbabfebac3003b5e9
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
    
    - Dans la section Disponibilité du Guide des données, sélectionnez Montrer. Pour plus d’informations sur le Guide des données, consultez [Explorer les tableaux de bord avec le Guide des données](https://help.tableau.com/v0.0/online/fr-fr/data_guide.htm).