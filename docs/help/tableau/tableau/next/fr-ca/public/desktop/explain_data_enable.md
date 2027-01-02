---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 503bffd233e14a02c9e6a93626c75775793c4205e30c4db116b0271dc2125749
title: Désactiver ou activer Expliquer les données pour un site
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/public/desktop/explain_data_enable.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/fr-ca/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c676fb88eb1b304e56cd4720825ab8ea6b21ce07953b8f499442d0b5e407f9d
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
    
    - Dans la section Disponibilité du guide des données, sélectionnez Afficher. Pour plus d’informations sur le guide des données, consultez [Explorer les tableaux de bord avec le Guide des données](https://help.tableau.com/v0.0/public/desktop/fr-ca/data_guide.htm).