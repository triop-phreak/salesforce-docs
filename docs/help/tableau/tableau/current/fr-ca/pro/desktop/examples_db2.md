---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4e7b16f33ad032683712373f67a52ec6bf7e0b7e3549feb0718cdd832a860a6d
title: IBM DB2
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_db2.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_db2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7038127e006f59577cb4f363f5ce9d29614c3d6bde763fe945114ff912d3045f
description: Cet article décrit comment connecter Tableau à une base de données IBM DB2 et configurer la source de données
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# IBM DB2

Cet article décrit comment connecter Tableau à une base de données IBM DB2 et configurer la source de données. Vous pouvez également utiliser ce connecteur pour vous connecter à une base de données IBM DB2 pour base de données z/OS. Reportez-vous aux [Spécifications techniques](http://www.tableau.com/fr-ca/products/techspecs) pour déterminer les bases de données DB2 prises en charge.

**Remarque :** Tableau prend en charge toutes les versions des plateformes du système d’exploitation IBM, à l’exception de la série « i ».

## Avant de commencer

Avant de commencer, rassemblez les informations de connexion suivantes :

- Nom du serveur qui héberge la base de données à laquelle vous souhaitez vous connecter (nom d’hôte) et numéro de port
- Nom de la base de données
- Nom d’utilisateur (ID utilisateur) et mot de passe
- Vous vous connectez à un serveur SSL?
- (Facultatif) Expression SQL initial à exécuter à chaque connexion de Tableau

Utilisez ce connecteur avec Tableau Desktop sur un ordinateur Windows.

### Paramètres des ports

Le numéro de port dépend du type du serveur auquel vous vous connectez et varie selon que le port auquel vous vous connectez est chiffré ou non. De manière générale, utilisez 50 000 pour un port non chiffré et 60 000 pour un port chiffré. Il est possible que votre serveur soit configuré pour utiliser un port non standard. Si vous ne savez pas à quel port vous connecter, contactez votre administrateur.

### Exigences en matière d’authentification SSL

Ce connecteur vous permet de vous connecter à votre serveur en utilisant l’authentification SSL. Si vous travaillez dans un environnement SSL, votre ordinateur est probablement déjà configuré pour prendre en charge SSL. Si vous rencontrez des problèmes lors de l’établissement d’une connexion de données SSL avec Tableau, vérifiez que le logiciel IBM suivant est installé sur votre ordinateur :

- Client IBM Data Server Runtime v10.5fp3 ou ultérieur

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-ca/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez IBM DB2. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :
    
    1. Entrez le nom du serveur qui héberge la base de données (nom d’hôte), le numéro de port et le nom de la base de données à laquelle vous souhaitez vous connecter.
    2. Entrez votre nom d’utilisateur (ID utilisateur) et votre mot de passe.
        
        Si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si la connexion n’aboutit toujours pas, cela signifie que votre ordinateur ne parvient pas à localiser le serveur. Contactez votre administrateur réseau ou votre administrateur de base de données pour une aide supplémentaire.
    3. (Facultatif) Sélectionnez SQL initial pour spécifier une commande SQL à exécuter au début de chaque connexion, par exemple lors de l’ouverture du classeur, de l’actualisation d’un extrait, de la connexion à Tableau Server ou de la publication sur Tableau Server. Pour plus d’informations, consultez [Exécuter SQL initial](https://help.tableau.com/current/pro/desktop/fr-ca/connect_basic_initialsql.htm).
    4. Sélectionnez Se connecter.
2. Sur la page Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
    2. Dans la liste déroulante Schéma, sélectionnez un schéma ou utilisez la zone de texte pour rechercher un schéma par nom.
    3. Sous Table, sélectionnez une table ou utilisez la zone de texte pour rechercher une table par son nom.
    4. Faites glisser une table vers l’espace de travail, puis sélectionnez l’onglet de la feuille pour démarrer votre analyse.
        
        Utilisez SQL personnalisé pour vous connecter à une requête spécifique plutôt qu’à la source de données entière. Pour plus d’informations, consultez [Se connecter à une requête SQL personnalisée](https://help.tableau.com/current/pro/desktop/fr-ca/customsql.htm).

**Remarque :** Tableau ne prend pas en charge le type de données DECFLOAT.

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.

[Connexion de Tableau à une base de données Db2](https://www.ibm.com/support/knowledgecenter/SS6NHC/com.ibm.swg.im.dashdb.doc/connecting/connect_connecting_tableau.html) - Consultez les instructions de connexion sur le site Web d’IBM.