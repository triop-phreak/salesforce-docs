---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 25a6fce6db4d78f55d2d6979f64f330d4196abf07337572fdb2b770e5f7091be
title: Splunk JDBC
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/examples_splunk_jdbc.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/examples_splunk_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 95dd82883b967ab5757599dc8cbbca99d90226db3dcb62d76ea38c52f7c07cf5
description: Connect Tableau to Splunk data using the JDBC connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# Splunk JDBC

**Remarque :** en remplacement de ce connecteur, utilisez le nouveau [connecteur Splunk JDBC sur Tableau Exchange](https://exchange.tableau.com/fr-FR/products/931 "Lien vers des informations sur le connecteur Splunk JDBC dans Tableau Exchange").Suivez les instructions de la page Exchange pour vous connecter à l’aide du connecteur Splunk JDBC.

Cet article décrit comment connecter Tableau à des données Splunk et configurer une source de données à l’aide du connecteur Splunk JDBC.

## Avant de commencer

Avant de démarrer, rassemblez les informations de connexion suivantes :

- URL du serveur, y compris le nom de la base de données, s’il y a plusieurs bases de données
- Nom d’utilisateur et mot de passe
- Jeton d’accès
- HTTPEventCollectorToken

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-fr/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez Splunk JDBC.Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur.Effectuez ensuite l’action suivante :
    
    1. Entrez l’URL du serveur.Vous devez utiliser HTTPS pour vous connecter aux données Splunk.
    2. Entrez votre nom d’utilisateur et votre mot de passe.
    3. Sélectionnez Connexion
        
        Si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si la connexion n’aboutit toujours pas, cela signifie que votre ordinateur ne parvient pas à localiser le serveur. Contactez votre administrateur de réseau ou de base de données pour une aide supplémentaire.
2. Dans le volet Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
    2. Sous Recherche enregistrée, entrez un nom de recherche enregistrée dans la zone de texte ou sélectionnez une recherche enregistrée dans la liste, puis faites-la glisser vers la zone supérieure de la page de la source de données.
    3. Sélectionnez l’onglet de la feuille pour démarrer votre analyse.

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-fr/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-fr/design_and_analyze.htm) – Lancez votre analyse de données.