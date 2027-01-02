---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 52edf4799607daa3871ceefe8170d2afb5601c45f5001003fcd30fc9f9fc03e3
title: MonetDB
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/examples_monetdb.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/examples_monetdb.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c79915f16fb2efe1c97693d8f1423d7d12f83bce89784eb443c0182c8a4d21e5
description: Connect Tableau to a MonetDB database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# MonetDB

Cet article décrit comment connecter Tableau à une base de données MonetDB et configurer la source de données.

## Avant de commencer

Avant de démarrer, rassemblez les informations de connexion suivantes :

- Nom du serveur qui héberge la base de données à laquelle vous souhaitez vous connecter
- Nom de la base de données
- Nom d’utilisateur et mot de passe
- (Facultatif) Expression SQL initial à exécuter à chaque connexion de Tableau

Utilisez ce connecteur avec Tableau Desktop sur un ordinateur Windows.

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-fr/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez MonetDB. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :

1. Entrez le nom du serveur qui héberge la base de données et celui de la base de données à laquelle vous souhaitez vous connecter.
2. Entrez le nom d’utilisateur et le mot de passe.
3. (Facultatif) Sélectionnez SQL initial pour spécifier une commande SQL à exécuter au début de chaque connexion, par exemple lors de l’ouverture du classeur, de l’actualisation d’un extrait, de la connexion à Tableau Server ou de la publication sur Tableau Server. Pour plus d’informations, voir [Exécuter SQL initial](https://help.tableau.com/current/pro/desktop/fr-fr/connect_basic_initialsql.htm).
4. Sélectionnez Connexion.
    
    Si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si la connexion n’aboutit toujours pas, cela signifie que votre ordinateur ne parvient pas à localiser le serveur. Contactez votre administrateur de réseau ou de base de données pour une aide supplémentaire.

3. Dans le volet Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
    2. Sélectionnez un schéma dans la liste déroulante Schéma.
    3. Sous Table, sélectionnez une table ou utilisez la zone de texte pour rechercher une table par son nom.
    4. Faites glisser une table vers l’espace de travail, puis sélectionnez l’onglet de la feuille pour démarrer votre analyse.
        
        Utilisez SQL personnalisé pour vous connecter à une requête spécifique plutôt qu’à la source de données entière. Pour plus d’informations, voir [Se connecter à une requête SQL personnalisée](https://help.tableau.com/current/pro/desktop/fr-fr/customsql.htm).

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-fr/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-fr/design_and_analyze.htm) – Lancez votre analyse de données.