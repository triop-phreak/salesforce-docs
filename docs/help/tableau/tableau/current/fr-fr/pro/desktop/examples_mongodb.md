---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d403aba9316c3a1463ea6c4c23c2deec6b36ff261236b7e461803b8d0d542cba
title: Connecteur MongoDB BI (obsolète)
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/examples_mongodb.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/examples_mongodb.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba65492cbcac9e05101ca666e16ccc3c5691675be4b472e80c26b036296c6285
description: Connect Tableau to MongoDB BI data and set up the data source (connector deprecated).
products:
  - Tableau Desktop
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# Connecteur MongoDB BI (obsolète)

Cet article décrit comment connecter Tableau aux données MongoDB Business Intelligence (BI) et configurer la source de données.

> [!WARNING]
> 
> **Avertissement** : le connecteur MongoDB BI est obsolète depuis la version 2025.3. Vous pouvez utiliser le connecteur jusqu’à ce qu’il soit retiré. Une fois supprimé, le connecteur cesse d’apparaître dans l’interface utilisateur de Tableau et toutes les sources de données utilisant le connecteur ne fonctionnent plus comme prévu. Un connecteur obsolète est supprimé 1 à 2 versions après sa déclaration d’obsolescence.

**Remarque :** en remplacement de ce connecteur, utilisez le nouveau [connecteur MongoDB SQL sur Tableau Exchange](https://exchange.tableau.com/products/1080 "Lien vers des informations sur le connecteur MongoDB dans Tableau Exchange").

## Avant de commencer

Avant de démarrer, rassemblez les informations de connexion suivantes :

- Nom du serveur qui héberge la base de données à laquelle vous souhaitez vous connecter
- Nom d’utilisateur et mot de passe, si l’authentification MongoDB est activée
- Le nom de la base de données associée aux informations d’identification de l’utilisateur si l’authentification MongoDB est activée
- Vous vous connectez à un serveur SSL ?
- (Facultatif) Expression SQL initial à exécuter à chaque connexion de Tableau

Vous devez installer et exécuter le connecteur MongoDB pour BI, version 2.1 ou ultérieur, avant de connecter Tableau à vos données MongoDB BI.

Pour obtenir le connecteur MongoDB pour BI, connectez-vous au site Web MongoDB et [téléchargez le connecteur](https://www.mongodb.com/try/download/bi-connector). Suivez les instructions d’[Installation](https://www.mongodb.com/docs/bi-connector/current/installation) sur le site MongoDB.

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-fr/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez Connecteur MongoDB BI. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :
    
    1. Entrez le nom du serveur.
    2. Si l’authentification MongoDB est activée, entrez votre nom d’utilisateur avec le nom de la base de données associée et le mot de passe. Pour des informations sur le format correct à utiliser, consultez [Options de connexion](#Sign-in). Si l’authentification MongoDB n’est pas activée, passez à l’étape c.
        
        Cochez la case Nécessite SSL lors de la connexion à un serveur SSL. Pour plus d’informations sur la connexion avec SSL à MongoDB, consultez [Connexion de Tableau à MongoDB](https://www.mongodb.com/tableau?jmp=tbl) sur le site Web de MongoDB.
    3. (Facultatif) Sélectionnez SQL initial pour spécifier une commande SQL à exécuter au début de chaque connexion, par exemple lors de l’ouverture du classeur, de l’actualisation d’un extrait, de la connexion à Tableau Server ou de la publication sur Tableau Server. Pour plus d’informations, voir [Exécuter SQL initial](https://help.tableau.com/current/pro/desktop/fr-fr/connect_basic_initialsql.htm).
    4. Sélectionnez Connexion.
        
        Si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si la connexion n’aboutit toujours pas, cela signifie que votre ordinateur ne parvient pas à localiser le serveur. Contactez votre administrateur de réseau ou de base de données pour une aide supplémentaire.
2. Dans le volet Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
    2. Sélectionnez l’onglet de la feuille pour démarrer votre analyse.

## Options de connexion

Les comptes utilisateur dans MongoDB sont associés à des bases de données logiques spécifiques dans MongoDB. Ainsi, lorsqu’ils se connectent à MongoDB, les utilisateurs doivent spécifier le nom de la base de données associée aux informations d’identification de l’utilisateur. L’opération a lieu par la transmission d’options spéciales dans la chaîne du nom d’utilisateur. Par exemple, si l’utilisateur `henrywilson` est associé à la base de données `example` , il entre ce qui suit dans le champ Nom d’utilisateur.

`henrywilson?source=example`

Vous pouvez utiliser l’option `mechanism` pour définir le mécanisme d’authentification si vous utilisez un mécanisme autre que celui par défaut, SCRAM-SHA-1. Par exemple, si l’utilisateur `henrywilson` souhaite se connecter à la base de données `example` en utilisant test/réponse comme mécanisme d’authentification, il entre ce qui suit dans le champ Nom d’utilisateur :

`henrywilson?source=example,mechanism=MONGODB-CR`

Pour plus d’informations sur les options d’authentification, consultez le site Web [MongoDB](https://docs.mongodb.com/manual/reference/connection-string#authentication-options).

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-fr/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-fr/design_and_analyze.htm) – Lancez votre analyse de données.