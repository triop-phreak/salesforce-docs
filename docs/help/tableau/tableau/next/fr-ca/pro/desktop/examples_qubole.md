---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6e12c233cf6f0f15dfa8da5ebfe8b84cd5eeba9ae7a71260ac757a37adf8acfe
title: Qubole Presto (obsolète)
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/pro/desktop/examples_qubole.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/fr-ca/examples_qubole.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 68edef12a52c52e2f37d184837ac5085a768034e89aaeb84821b7a56856ed1fe
description: Connect Tableau to Qubole Presto and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# Qubole Presto (obsolète)

Cet article décrit comment connecter Tableau à Google Drive et configurer la source de données.

**Important :** Depuis la version 2026.2, le connecteur Qubole Presto est obsolète. Il sera retiré dans une prochaine version. Vous pouvez utiliser le connecteur jusqu’à ce qu’il soit retiré. Une fois le connecteur retiré, il sera supprimé de l’interface utilisateur de Tableau et toutes les sources de données utilisant le connecteur ne fonctionneront plus comme prévu. En règle générale, un connecteur obsolète est retiré une ou deux versions après son obsolescence.

## Avant de commencer

Avant de commencer, rassemblez les informations de connexion suivantes :

- Point de terminaison - URL du point de terminaison en fonction de la région où vous avez le compte Qubole
- Nom du catalogue (« Hive » est le nom par défaut)
- Étiquette de groupement
- Mot de passe (jeton API)
- (Facultatif) Expression SQL initial à exécuter à chaque connexion de Tableau

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-ca/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez Presto. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :
    
    1. Entrez le point de terminaison.
        
        **Remarque :** l’utilisateur avancé peut utiliser des propriétés supplémentaires dans le champ **Point de terminaison**, par exemple : `https:/api.qubole.com; LogLevel=6;LogPath=C:\\Users\\User\\Desktop`  
        Pour plus d’informations, consultez la section « Propriétés supplémentaires (facultatif) » de la rubrique [Définir la chaîne de connexion JDBC](https://docs.qubole.com/en/latest/connectivity-options/use-qubole-drivers/JDBC-driver/additional-properties.html) sur le site Web Qubole.
    2. Entrez le nom du Catalogue.
    3. Saisissez l’Étiquette du groupement.
    4. Entrez le Mot de passe, qui est un jeton API.
    5. (Facultatif) Sélectionnez SQL initial pour spécifier une commande SQL à exécuter au début de chaque connexion, par exemple lors de l’ouverture du classeur, de l’actualisation d’un extrait, de la connexion à Tableau Server ou de la publication sur Tableau Server. Pour plus d’informations, consultez [Exécuter SQL initial](https://help.tableau.com/v0.0/pro/desktop/fr-ca/connect_basic_initialsql.htm).
    6. Sélectionnez Se connecter.
        
        Si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si la connexion n’aboutit toujours pas, cela signifie que votre ordinateur ne parvient pas à localiser le serveur. Contactez votre administrateur réseau ou votre administrateur de base de données pour une aide supplémentaire.
2. Sur la page Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
    2. Sous Schéma, sélectionnez une table ou utilisez la zone de texte pour rechercher un schéma par son nom.
    3. Sous Table, sélectionnez une table ou utilisez la zone de texte pour rechercher une table par son nom.
    4. Faites glisser la table vers l’espace de travail, puis sélectionnez l’onglet de la feuille pour démarrer votre analyse.
        
        Utilisez SQL personnalisé pour vous connecter à une requête spécifique plutôt qu’à la source de données entière. Pour plus d’informations, consultez [Se connecter à une requête SQL personnalisée](https://help.tableau.com/v0.0/pro/desktop/fr-ca/customsql.htm).

## Connexion sur un Mac

Si vous utilisez Tableau Desktop sur un Mac, lorsque vous entrez le nom du serveur auquel vous connecter, utilisez un nom de domaine totalement qualifié, par exemple mydb.test.ourdomain.lan, plutôt qu’un nom de domaine relatif tel que mydb ou mydb.test.

Vous pouvez sinon ajouter le domaine à la liste des Domaines de recherche pour l’ordinateur Mac. De cette manière, lorsque vous vous connectez, vous n’avez qu’à fournir le nom du serveur. Pour actualiser la liste des domaines de recherche, accédez à Préférences Système > Réseau > Avancé, puis ouvrez l’onglet DNS.

## Voir également

- [Configurer des sources de données](https://help.tableau.com/v0.0/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/v0.0/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.