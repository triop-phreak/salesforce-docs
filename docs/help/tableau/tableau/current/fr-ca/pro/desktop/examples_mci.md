---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 534994139333d6ac8a211db9c6c9772639b23e6f43839196372bb463afb17a53
title: Marketing Cloud Intelligence
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_mci.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_mci.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cb3c17f8e67ea52ec645c6025f72fa85aee9dd889aa105fdc382bd60f33e41fb
description: Connect Tableau to Marketing Cloud Intelligence (formerly Datorama) and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Marketing Cloud Intelligence

**Remarque :** Le connecteur Marketing Cloud Intelligence a remplacé le connecteur Datorama.

Cet article décrit comment connecter Tableau à Marketing Cloud Intelligence.

## Avant de commencer

Avant de commencer, rassemblez les informations de connexion suivantes :

- Nom de l’environnement et de l’ID d’espace de travail auxquels vous souhaitez vous connecter
- Nom d’utilisateur et mot de passe
- (Facultatif) Expression SQL initial à exécuter à chaque connexion de Tableau

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-ca/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez Marketing Cloud Intelligence. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :

1. Choisissez l’environnement dans lequel vous souhaitez travailler.
2. Entrez l’ID de l’espace de travail.
3. Entrez le jeton d’accès de [Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=sf.datorama.htm&langage=en_US&type=5).
4. Sélectionnez Se connecter.
    
    Si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si la connexion n’aboutit toujours pas, cela signifie que votre ordinateur ne parvient pas à localiser le serveur. Contactez votre administrateur réseau ou votre administrateur de base de données pour une aide supplémentaire.

3. Sur la page Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
    2. Dans la liste déroulante Base de données, sélectionnez une base de données.
    3. Sous Table, sélectionnez une table ou utilisez le champ de recherche pour rechercher une table par nom.
    4. Faites glisser une table vers l’espace de travail, puis sélectionnez l’onglet de la feuille pour démarrer votre analyse.
        
        Utilisez SQL personnalisé pour vous connecter à une requête spécifique plutôt qu’à la source de données entière. Pour plus d’informations, consultez [Se connecter à une requête SQL personnalisée](https://help.tableau.com/current/pro/desktop/fr-ca/customsql.htm).

## Connexion sur un Mac

Si vous utilisez Tableau Desktop sur un Mac, lorsque vous entrez le nom du serveur auquel vous connecter, utilisez un nom de domaine totalement qualifié, par exemple mydb.test.ourdomain.lan, plutôt qu’un nom de domaine relatif tel que mydb ou mydb.test.

Vous pouvez sinon ajouter le domaine à la liste des Domaines de recherche pour l’ordinateur Mac. De cette manière, lorsque vous vous connectez, vous n’avez qu’à fournir le nom du serveur. Pour actualiser la liste des domaines de recherche, accédez à Préférences Système > Réseau > Avancé, puis ouvrez l’onglet DNS.

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.