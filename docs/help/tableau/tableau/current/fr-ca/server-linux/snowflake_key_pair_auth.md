---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7bcec1845d7edda2f75920a6e31ab90a10bf18406f0fa23e8ce743cd01a30f29
title: Configurer Snowflake pour l’authentification par paire de clés
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/snowflake_key_pair_auth.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/snowflake_key_pair_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c35f7fd93686cc1de4d5ba7f52b32b2a9d1c226fec60105137ebcf90a3bd69d1
description: Configure Tableau for Snowflake key-pair authentication.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Configurer Tableau pour l’authentification par paire de clés Snowflake

Pour publier des classeurs ou des flux à l’aide de sources de données Snowflake protégées par une authentification par paire de clés depuis Tableau Desktop ou Tableau Prep vers un site Tableau Cloud ou Tableau Server, vous devez également configurer ce site pour prendre en charge ces identifiants. Cela implique d'ajouter vos détails d'authentification nouvelles ou mises à jour pour l'authentification par paire de clés Snowflake à la section Identifiants enregistrés des Paramètres du compte.

**Remarques**

- Pour prendre en charge l’authentification par paire de clés pour la connexion à Snowflake, vous devez installer un pilote ODBC pour Snowflake (version 3.4.0 ou plus récente).
- Vous devez utiliser OpenSSL version 3.x ou plus récente pour créer les clés pour cette authentification.
- Chaque instance de Tableau Desktop qui utilise des données Snowflake protégées par l’authentification par paire de clés nécessitera que l’utilisateur fournisse le fichier de la clé dans le cadre de la connexion aux données. Pour plus d’informations, consultez [Snowflake](https://help.tableau.com/current/pro/desktop/fr-ca/examples_snowflake.htm).
- Les classeurs, les sources de données et les flux Prep qui contiennent une authentification par paire de clés doivent être publiés sur Tableau Cloud ou Tableau Server depuis Tableau Desktop ou Tableau Prep Builder.
- L’authentification par paire de clés n’est actuellement pas prise en charge pour les éléments suivants :
    
    - Création Web de classeurs ou de sources de données, y compris la modification de classeurs ou de sources de données publiés existants sur le Web
    - Création Web Prep, y compris la modification la modification de flux Prep existants sur le Web
    - Connexions virtuelles (VConns)

## Ajouter les détails d'authentification par paire de clés

1. Connectez-vous à Tableau Cloud ou Tableau Server et accédez à la page Paramètres de mon compte.
2. Trouvez Identifiants enregistrés pour les sources de données dans la section Sécurité.
3. En regard de Snowflake, cliquez sur Ajouter
4. Dans la fenêtre Ajouter de nouveaux identifiants enregistrés, sélectionnez Authentification par paire de clés, puis cliquez sur Ajouter.
5. Dans la fenêtre Ajouter des identifiants d’authentification par paire de clés, entrez votre serveur Snowflake, votre rôle (facultatif) et le nom d’utilisateur associé à ces identifiants.
    
    Remarque : Le rôle et le nom d’utilisateur respectent la casse et doivent correspondre exactement aux informations enregistrées dans Tableau Cloud ou Tableau Server, sous Paramètres de mon compte > Informations sur la paire de clés Snowflake.
6. Pour Fichier de clé privée, cliquez sur Choisir un fichier et sélectionnez le fichier .p8 qui contient votre clé privée.
7. (Facultatif) Si la clé est associée à un mot de passe ou à une phrase secrète, entrez-le dans le champ Mot de passe, puis cliquez sur Ajouter.

Vous êtes maintenant prêt à partager des classeurs et des flux protégés par l’authentification par paire de clés entre Tableau Desktop ou Tableau Prep Builder et votre site.

## Voir également

- [Snowflake](https://help.tableau.com/current/pro/desktop/fr-ca/examples_snowflake.htm) – Apprenez à configurer une connexion à Snowflake pour récupérer et analyser des données.