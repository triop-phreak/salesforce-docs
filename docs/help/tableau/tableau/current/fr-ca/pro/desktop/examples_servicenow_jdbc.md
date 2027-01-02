---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d6163093642c375a3721a2cc8a43e066667f5d3e2d4c43a069a8f0944c92e214
title: ServiceNow
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_servicenow_jdbc.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_servicenow_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96d3c8cfe078f629dbaa67c4065e2b708747a9ab15cbed4bce1575fed53f4ed6
description: Connect Tableau to the ServiceNow JDBC connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# ServiceNow

Cet article explique comment connecter Tableau au connecteur JDBC ServiceNow et comment configurer la source de données.

**Remarque :** L’authentification multifacteur (MFA) n’est pas prise en charge par ce connecteur.

## Avant de commencer

Avant de commencer, rassemblez les informations de connexion suivantes :

- Instance ServiceNow à laquelle vous souhaitez vous connecter : nuage ou sur site
- Nom d’utilisateur et mot de passe avec un accès approprié aux données.

## Établir la connexion et configurer la source des données

### Installation de la connexion

Vous pouvez installer le connecteur depuis [Tableau Extension Gallery](https://exchange.tableau.com/products/826) ou en cliquant sur Installer depuis Tableau Desktop.

Ce connecteur nécessite un module d’extension (fichier taco) et un pilote pour communiquer avec l’instance. Il se peut que le pilote requis soit déjà installé sur votre ordinateur. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-ca/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

1. Démarrez Tableau et sous Connexion, sélectionnez ServiceNow. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :
    
    1. Entrez votre instance ServiceNow, votre nom d’utilisateur et votre mot de passe.
    2. Sélectionnez Se connecter.
    3. Sélectionnez Connexion.  
        Si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si la connexion n’aboutit toujours pas, cela signifie que votre ordinateur ne parvient pas à localiser le serveur. Contactez votre administrateur réseau ou ServiceNow.
2. Sur la page Source de données, procédez comme suit :
    
    (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
    
    a. Sous Table, sélectionnez une table et faites-la glisser sur le haut de l’espace de travail.
    
    b. Sélectionnez l’onglet de la feuille pour démarrer votre analyse.  
    Une fois l’onglet de la feuille sélectionné, Tableau importe les données en créant un extrait.
    
    ## Actualiser vos données
    
    Tableau prend uniquement en charge les connexions pour ServiceNow, non les connexions en direct. Vous pouvez mettre à jour les données en actualisant l’extrait. Les actualisations incrémentielles ne sont pas prises en charge. Pour plus d’informations, consultez [Actualiser les extraits](https://help.tableau.com/current/pro/desktop/fr-ca/extracting_refresh.htm). Pour des informations sur les programmations d’actualisation, consultez [Programmer des actualisations d’extrait tandis que vous publiez un classeur](https://help.tableau.com/current/pro/desktop/fr-ca/publish_workbooks_schedules.htm).

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.