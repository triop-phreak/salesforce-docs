---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1e54304c2683ec4c5629ba3f51f76a2cbff67a6d61ee6593c8f766c69793d34d
title: Connecteur MongoDB BI (obsolète)
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_mongodb.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_mongodb.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 355a48f9ad4805b01e80b081ca933eb77ada9b58920f97668b9fe9bf5a3abb25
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
> **Avertissement** : le connecteur MongoDB BI est obsolète depuis la version 2025.3. Vous pouvez utiliser le connecteur jusqu’à ce qu’il soit retiré. Lorsque le connecteur sera retiré, il sera supprimé de l’interface utilisateur de Tableau et toutes les sources de données utilisant le connecteur ne fonctionneront plus comme prévu. Le connecteur obsolète sera retiré 1 à 2 versions après son obsolescence.

**Remarque :** Pour remplacer ce connecteur, utilisez le nouveau [connecteur MongoDB SQL dans Tableau Exchange](https://exchange.tableau.com/products/1080 "Lien vers des renseignements sur le connecteur MongoDB dans Tableau Exchange").

## Avant de commencer

Avant de commencer, rassemblez les informations de connexion suivantes :

- Nom du serveur qui héberge la base de données à laquelle vous souhaitez vous connecter
- Nom d’utilisateur et mot de passe, si l’authentification MongoDB est activée
- Le nom de la base de données associée aux informations d’identification de l’utilisateur si l’authentification MongoDB est activée
- Vous vous connectez à un serveur SSL?
- (Facultatif) Expression SQL initial à exécuter à chaque connexion de Tableau

Vous devez installer et exécuter le connecteur MongoDB pour BI, version 2.1 ou ultérieur, avant de connecter Tableau à vos données MongoDB BI.

Pour obtenir le connecteur MongoDB pour BI, connectez-vous au site Web MongoDB et [téléchargez le connecteur](https://www.mongodb.com/try/download/bi-connector). Suivez les instructions d’[Installation](https://www.mongodb.com/docs/bi-connector/current/installation) sur le site MongoDB.

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-ca/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez Connecteur MongoDB BI. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :
    
    1. Entrez le nom du serveur.
    2. Si l’authentification MongoDB est activée, entrez votre nom d’utilisateur avec le nom de la base de données associée et le mot de passe. Pour des informations sur le format correct à utiliser, consultez [Options de connexion](#Sign-in). Si l’authentification MongoDB n’est pas activée, passez à l’étape c.
        
        Cochez la case Nécessite SSL lors de la connexion à un serveur SSL. Pour plus d’informations sur la connexion avec SSL à MongoDB, consultez [Connexion de Tableau à MongoDB](https://www.mongodb.com/tableau?jmp=tbl) sur le site Web de MongoDB.
    3. (Facultatif) Sélectionnez SQL initial pour spécifier une commande SQL à exécuter au début de chaque connexion, par exemple lors de l’ouverture du classeur, de l’actualisation d’un extrait, de la connexion à Tableau Server ou de la publication sur Tableau Server. Pour plus d’informations, consultez [Exécuter SQL initial](https://help.tableau.com/current/pro/desktop/fr-ca/connect_basic_initialsql.htm).
    4. Sélectionnez Se connecter.
        
        Si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si la connexion n’aboutit toujours pas, cela signifie que votre ordinateur ne parvient pas à localiser le serveur. Contactez votre administrateur réseau ou votre administrateur de base de données pour une aide supplémentaire.
2. Sur la page Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
    2. Sélectionnez l’onglet de la feuille pour démarrer votre analyse.

## Options de connexion

Les comptes utilisateur dans MongoDB sont associés à des bases de données logiques spécifiques dans MongoDB. Ainsi, lorsqu’ils se connectent à MongoDB, les utilisateurs doivent spécifier le nom de la base de données associée aux identifiants de l’utilisateur. L’opération a lieu par la transmission d’options spéciales dans la chaîne du nom d’utilisateur. Par exemple, si l’utilisateur `henrywilson` est associé à la base de données `example` , il entre ce qui suit dans le champ Nom d’utilisateur.

`henrywilson?source=example`

Vous pouvez utiliser l’option `mechanism` pour définir le mécanisme d’authentification si vous utilisez un mécanisme autre que celui par défaut, SCRAM-SHA-1. Par exemple, si l’utilisateur `henrywilson` souhaite se connecter à la base de données `example` en utilisant test/réponse comme mécanisme d’authentification, il entre ce qui suit dans le champ Nom d’utilisateur :

`henrywilson?source=example,mechanism=MONGODB-CR`

Pour plus d’informations sur les options d’authentification, consultez le site Web [MongoDB](https://docs.mongodb.com/manual/reference/connection-string#authentication-options).

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.