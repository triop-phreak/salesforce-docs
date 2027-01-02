---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9e44271be475e665cf2a8ee083090615721cf829d1d12abeca92df4e9fe1d719
title: Apache Impala
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/examples_apache_impala.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/examples_apache_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 84d7c2c0685b5b3f7122f2f203d69e28f8490cdce113371cc700b486cc3c97e3
description: Connect Tableau to open-source Apache Impala and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Apache Impala

Cet article décrit comment connecter Tableau à des données Apache Impala open source et configurer la source de données.

## Avant de commencer

Avant de démarrer, rassemblez les informations de connexion suivantes :

- Nom du serveur qui héberge la base de données à laquelle vous souhaitez vous connecter et numéro de port
- Authentification :
    
    - Aucun
    - LDAP
    - Intégré (Kerberos)
- Le nom d’utilisateur et le mot de passe dépendent de la méthode d’authentification que vous choisissez
- Mode de transport
- Base de données
- Version du protocole Thrift
- Vous vous connectez à un serveur SSL ?

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-fr/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez Apache Impala. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :
    
    1. Entrez le nom du **Serveur** et le **Port**.
    2. Sélectionnez une méthode d’**Authentification** et entrez un nom d’utilisateur et un mot de passe si vous y êtes invité.
    3. Sélectionnez un **Mode de transport**
    4. (Facultatif) Entrez une **base de données** à laquelle vous connecter.
    5. Définissez **Utiliser SSL** sur **True** si SSL est requis.
    6. (Facultatif) Spécifiez le certificat de serveur SSL au format PEM complet ou indiquez un chemin d’accès du fichier local au certificat. En l’absence de spécification, tout certificat approuvé par la machine est accepté.
    7. Sélectionnez une **version de protocole** Thrift.
    8. Sélectionnez **Connexion**.
        
        **Remarque** : si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si vous ne parvenez toujours pas à vous connecter, contactez votre administrateur de base de données ou de réseau.
2. Dans le volet Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données en haut de la page, puis tapez un nom de source de données unique.
    2. Dans la liste déroulante Base de données, sélectionnez une base de données.
    3. Sous Table, sélectionnez une table ou utilisez le champ de recherche pour rechercher une table par nom.
    4. Faites glisser une table vers l’espace de travail, puis sélectionnez l’onglet de la feuille pour démarrer votre analyse.

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-fr/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-fr/design_and_analyze.htm) – Lancez votre analyse de données.