---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8a38d12235fbc07e043849fbb7e4dbcba716eb8300ab0fe38d83133849b46f0c
title: Apache Impala
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_apache_impala.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_apache_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f7ed3a0e430bad468a4ce8567dd01f9d61c06645e3d6700cff569cff4d641b5a
description: Connect Tableau to open-source Apache Impala and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Apache Impala

Cet article décrit comment connecter Tableau au moteur en source libre Apache Impala et comment configurer la source de données.

## Avant de commencer

Avant de commencer, rassemblez les informations de connexion suivantes :

- Nom du serveur qui héberge la base de données à laquelle vous souhaitez vous connecter et son numéro de port
- Authentification :
    
    - Aucune
    - LDAP
    - Intégré (Kerberos)
- Le nom d’utilisateur et le mot de passe dépendent de la méthode d’authentification que vous choisissez
- Mode de transport
- Base de données
- Version du protocole Thrift
- Vous vous connectez à un serveur SSL?

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-ca/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez Apache Impala. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :
    
    1. Entrez le nom du **serveur** et le **port**.
    2. Sélectionnez une méthode d’**authentification** et entrez un nom d’utilisateur et un mot de passe si vous y êtes invité.
    3. Sélectionner un **mode de transport**
    4. (Facultatif) Entrez une **base de données** à laquelle vous connecter.
    5. Réglez **Utiliser SSL** sur **True** si SSL est requis.
    6. (Facultatif) Spécifiez le certificat de serveur SSL au format PEM complet ou indiquez le chemin d’accès du fichier local au certificat. S’il n’est pas spécifié, tout certificat approuvé par la machine est accepté.
    7. Sélectionnez une **version de protocole** pour Thrift.
    8. Sélectionnez **Se connecter**.
        
        **Remarque :** Si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si vous ne parvenez toujours pas à vous connecter, contactez votre administrateur de base de données ou de réseau.
2. Sur la page Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données en haut de la page, puis tapez un nom de source de données unique.
    2. Dans la liste déroulante Base de données, sélectionnez une base de données.
    3. Sous Table, sélectionnez une table ou utilisez le champ de recherche pour rechercher une table par nom.
    4. Faites glisser une table vers l’espace de travail, puis sélectionnez l’onglet de la feuille pour démarrer votre analyse.

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.