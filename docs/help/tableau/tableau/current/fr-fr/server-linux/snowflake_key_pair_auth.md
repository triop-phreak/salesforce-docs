---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ccb5c1cd2ab94c7a20e670427c8002963e8f3a2bbce8855052674ee2be2d3a38
title: Configurer Snowflake pour l’authentification par paire de clés
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/snowflake_key_pair_auth.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/snowflake_key_pair_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 906485d208f9b7c0333438ecb125053de056462908b5c31b7baf8229879ee836
description: Configure Tableau for Snowflake key-pair authentication.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Configurer Tableau pour l’authentification par paire de clés Snowflake

Pour publier des classeurs ou des flux utilisant des sources de données Snowflake protégées à l’aide de l’authentification par paire de clés depuis Tableau Desktop ou Tableau Prep vers un site Tableau Cloud ou Tableau Server, vous devez également configurer ce site pour qu’il prenne en charge ces informations d’identification. Cela implique d’ajouter vos informations d’authentification nouvelles ou mises à jour pour l’authentification par paire de clés Snowflake à la section Informations d’identification enregistrées des paramètres de votre compte.

**Remarques**

- Si vous souhaitez prendre en charge l’authentification par paire de clés pour la connexion à Snowflake, vous devez installer un pilote ODBC depuis Snowflake (version 3.4.0 ou plus récente).
- Vous devez utiliser OpenSSL version 3.x ou plus récente pour créer les clés destinées à cette authentification.
- Chaque instance de Tableau Desktop qui utilise des données Snowflake protégées par l’authentification par paire de clés exige que l’utilisateur fournisse le fichier de clé dans le cadre de la connexion aux données. Pour plus d’informations, consultez [Snowflake](https://help.tableau.com/current/pro/desktop/fr-fr/examples_snowflake.htm).
- Les classeurs, les sources de données et les flux Prep qui contiennent l’authentification par paire de clés doivent être publiés sur Tableau Cloud ou Tableau Server depuis Tableau Desktop ou Tableau Prep Builder.
- L’authentification par paire de clés n’est actuellement pas prise en charge pour les éléments suivants :
    
    - Création Web de classeurs ou de sources de données, y compris la modification de classeurs ou de sources de données publiés existants sur le Web
    - Création Web Prep, y compris la modification de flux Prep existants sur le Web
    - Connexions virtuelles (VConn)

## Ajouter les détails d’authentification par paire de clés

1. Connectez-vous à Tableau Cloud ou Tableau Server et accédez à la page Paramètres de Mon compte.
2. Localisez Informations d’identification enregistrées pour les sources de données dans la section Sécurité.
3. À côté de Snowflake, cliquez sur Ajouter.
4. Dans la fenêtre Ajouter une nouvelle information d’identification enregistrée, sélectionnez Authentification par paire de clés, puis cliquez sur Ajouter.
5. Dans la fenêtre Ajouter des informations d’identification d’authentification par paire de clés, entrez votre serveur Snowflake, le rôle (facultatif) et le nom d’utilisateur associé à ces informations d’identification.
    
    Remarque : le rôle et le nom d’utilisateur sont sensibles à la casse et doivent correspondre aux valeurs enregistrées sur Tableau Cloud ou Tableau Server sous Paramètres de Mon compte \> Informations sur la paire de clés Snowflake .
6. Dans Fichier de clé privée, cliquez sur Choisir un fichier et sélectionnez le fichier .p8 qui contient votre clé privée.
7. (Facultatif) Si la clé est associée à un mot de passe (ou à une phrase secrète), saisissez-le dans le champ Mot de passe, puis cliquez sur Ajouter.

Vous êtes maintenant prêt à partager des classeurs et des flux protégés à l’aide de l’authentification par paire de clés depuis Tableau Desktop ou Tableau Prep Builder sur votre site.

## Voir également

- [Snowflake](https://help.tableau.com/current/pro/desktop/fr-fr/examples_snowflake.htm) - Apprenez à configurer une connexion à Snowflake pour récupérer et analyser des données.