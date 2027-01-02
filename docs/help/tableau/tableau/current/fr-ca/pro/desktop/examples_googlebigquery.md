---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 360b79af6e35d065d921a2b01a63c25043af3627f24c7e25878ddf69f6a615d5
title: Google BigQuery
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_googlebigquery.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_googlebigquery.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1a7565ada72519f677d906b82968c304ecf638f422093ab722ab8e1c756ac2dd
description: Connect Tableau to Google BigQuery and set up the data source with OAuth.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# Google BigQuery

Cet article décrit comment connecter Tableau à des données Google BigQuery et configurer la source de données.

Remarque : certaines des fonctionnalités et personnalisations répertoriées dans cet article ne sont pas prises en charge dans Tableau Prep Builder. Pour plus d’informations sur la connexion aux données dans Prep Builder, consultez [Se connecter aux données](https://help.tableau.com/current/prep/fr-ca/prep_connect.htm#connect-via-builtin-connectors-for-popular-data-types).

## Avant de commencer

Avant de commencer, rassemblez les informations de connexion suivantes :

- Courriel ou téléphone, et mot de passe Google BigQuery

## Recommandation

### Configurez un client OAuth personnalisé pour utiliser les stratégies informatiques de votre entreprise

Vous pouvez contrôler entièrement votre configuration OAuth en fonction de vos propres stratégies informatiques avec un client OAuth personnalisé. L’option d’utiliser votre propre client OAuth vous évite d’être lié aux cycles de publication de Tableau et au calendrier de rotation des clients OAuth de Tableau. Pour plus d’information sur la configuration de votre propre client OAuth, consultez [Configurer un OAuth personnalisé pour un site](https://help.tableau.com/current/server/fr-ca/config_oauth_google.htm#custom).

## Établir la connexion et configurer la source des données

**Remarque :** pour utiliser les informations d’identification du compte de service pour une nouvelle source de données Google BigQuery, la connexion doit être créée dans Tableau Desktop.

1. Démarrez Tableau et sous Connexion, sélectionnez Google BigQuery.
    
    Appliquez l’une des 2 options suivantes pour continuer.
    
    Option 1 :
    
    1. Dans Authentification, sélectionnez **Se connecter avec OAuth** .
    2. Cliquez sur **Connexion**.
    3. Entrez votre mot de passe pour continuer.
    4. Sélectionnez **Accepter** pour autoriser Tableau à accéder à vos données Google BigQuery. Vous serez invité à fermer le navigateur.
    
    ![Fenêtre d’authentification Google BigQuery avec l’option Se connecter avec OAuth sélectionnée dans le menu déroulant Authentification.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/example_googlebigqueryoauth.png)
    
    Option 2 :
    
    > [!TIP]
    > 
    > **Conseil :** si vous utilisez Tableau Server ou Tableau Cloud pour la publication, vous devez commencer par vous connecter au produit que vous utilisez, puis ajouter vos informations d’identification Google BigQuery enregistrées dans les paramètres du compte. Cela évitera une « erreur d’identifiants non valides ».
    
    1. Dans Authentification, sélectionnez **Se connecter avec un compte de service (fichier JSON)**.
    2. Entrez le chemin d’accès du fichier ou utilisez le bouton **Parcourir** pour le rechercher.
    3. Cliquez sur **Connexion**.
    4. Entrez votre mot de passe pour continuer.
    5. Sélectionnez **Accepter** pour autoriser Tableau à accéder à vos données Google BigQuery. Vous serez invité à fermer le navigateur.

![Fenêtre d’authentification Google BigQuery avec l’option Se connecter avec un compte de service sélectionnée dans le menu déroulant Authentification.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/example_googlebigquery2.1.png)

4. Sur la page Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
    2. (Facultatif) Dans la liste déroulante Billing Project, sélectionnez un projet de facturation. Si vous ne sélectionnez pas un projet de facturation, `EmptyProject` apparaît dans le champ une fois que vous avez sélectionné les champs restants.
    3. Dans la liste déroulante Project, sélectionnez un projet. Vous pouvez également sélectionner publicdata pour vous connecter à l’exemple de données dans BigQuery.
    4. Dans la liste déroulante Dataset, sélectionnez un jeu de données.
    5. Sous Table, sélectionnez une table.
        
        Utilisez SQL personnalisé pour vous connecter à une requête spécifique plutôt qu’à la source de données entière. Pour plus d’informations, consultez [Se connecter à une requête SQL personnalisée](https://help.tableau.com/current/pro/desktop/fr-ca/customsql.htm).
        
        **Remarque :** Depuis Tableau version 2026.2, vous pouvez vous connecter à des colonnes de données spatiales. Pour plus d’informations, consultez [Connexion aux données spatiales dans une base de données](https://help.tableau.com/current/pro/desktop/fr-ca/maps_spatial_sql.htm).

Remarques :  
\- Google BigQuery a modifié la prise en charge de BigQuery legacy SQL (BQL) en SQL standard. Vos classeurs sont mis à niveau de manière à prendre en charge SQL standard lorsque vous les ouvrez dans Tableau.  
\- En raison du volume important de données existantes dans BigQuery, Tableau recommande d’utiliser l’option de connexion en direct.  
\- La fonction Radians() n’est pas prise en charge dans Google BigQuery.

## Utiliser les attributs de personnalisation pour améliorer les performances de requête

**Remarque :** Les attributs de personnalisation ne sont pas actuellement pris en charge dans Tableau Prep Builder.

Vous pouvez utiliser les attributs de personnalisation pour améliorer les performances des ensembles de résultats volumineux renvoyés par BigQuery à Tableau Cloud, Tableau Server, et sur Tableau Desktop.

Vous pouvez inclure les attributs de personnalisation dans votre classeur ou votre source de données publié(e), tant que vous spécifiez les attributs avant de publier le classeur ou la source de données sur Tableau Cloud ou Tableau Server.

### Utiliser les attributs de personnalisation Google BigQuery

Les attributs de personnalisation acceptent les valeurs de nombre entier et affectent à la fois les requêtes en direct et les actualisations d’extrait pour la connexion spécifiée.

Les attributs suivants sont les plus utiles pour améliorer les performances d’ensembles de résultats volumineux :

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">bq-fetch-tasks</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Nombre de tâches en arrière-plan parallèles à utiliser lors de la récupération de données à l’aide de HTTP. La valeur par défaut est 10.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">bq-large-fetch-rows</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Nombre de lignes à récupérer dans chaque lot pour des requêtes de spouling. La valeur par défaut est 50000.</p></td></tr></tbody></table>

Les attributs suivants sont également disponibles et sont utilisés pour les petites requêtes :

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">bq-fetch-rows</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Nombre de lignes à récupérer dans chaque lot pour des requêtes sans spouling. La valeur par défaut est 10000.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">bq-response-rows</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Nombre de lignes renvoyées dans des requêtes sans lots ni spouling. La valeur par défaut est 10000.</td></tr></tbody></table>

Ce paramètre de capacité accepte les valeurs yes ou no, et peut être utile lors de tests :

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">CAP_BIGQUERY_FORCE_SPOOL_JOB</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Forcer toutes les requêtes à utiliser l’approche de table temporaire. La valeur par défaut est «&nbsp;non&nbsp;». Remplacez la valeur par «&nbsp;oui&nbsp;» pour activer cet attribut.</td></tr></tbody></table>

#### Comment Tableau renvoie les lignes depuis Google BigQuery

Tableau utilise deux approches pour renvoyer des lignes depuis BigQuery : l’approche par défaut sans spouling ou l’approche de table temporaire (spouling) :

- Lors de la première tentative, les requêtes sont exécutées en utilisant la requête par défaut sans spouling, qui utilise le paramètre bq-fetch-rows.
- Si l’ensemble de résultats est trop volumineux, l’API BigQuery renvoie une erreur et le connecteur Tableau BigQuery fait une nouvelle tentative de requête en enregistrant les résultats dans une table temporaire BigQuery. Le connecteur BigQuery lit ensuite la table temporaire, qui est une tâche de spouling utilisant le paramètre bq-large-fetch-rows.

### Comment spécifier les attributs

Vous pouvez spécifier des attributs de l’une des deux manières suivantes : dans un fichier de personnalisation de source de données Tableau `.tdc` ou dans le code XML du classeur ou de la source de données.

#### Spécifier des attributs dans un fichier `.tdc`

Pour spécifier les attributs de personnalisation pendant une opération de publication de classeur ou de source de données, depuisTableau Desktop, procédez comme suit :

1. Créez un fichier XML contenant les attributs de personnalisation.
2. Enregistrez le fichier avec une extension `.tdc` , par exemple `BigQueryCustomization.tdc`.
3. Enregistrez le fichier dans le dossier `My Tableau Repository\Datasources`.

Les attributs de personnalisation des fichiers `.tdc` sont lus et inclus par Tableau Desktop lors de la publication de la source de données ou du classeur dans Tableau Cloud ou Tableau Server.

Important : Les fichiers TDC peuvent être utilisés pour personnaliser la fonctionnalité d’une connexion ou pour diagnostiquer et résoudre les problèmes liés à la connexion à vos données. Tableau n’est pas en mesure de tester en profondeur toutes les modifications potentielles que vous pourriez apporter à ces fichiers. La création et l’utilisation de fichiers TDC nécessitent une édition manuelle. De plus, il est essentiel de les tester minutieusement avant de les déployer dans un environnement de production.

##### Exemple d’un fichier .tdc avec les paramètres recommandés pour les extraits volumineux

<connection-customization class='bigquery' enabled='true' version='8.0' >

  <vendor name='bigquery' />

  <driver name='bigquery' />

  <customizations>

    <customization name='bq-fetch-tasks' value='10' />

    <customization name='bq-large-fetch-rows' value='10000' />

  </customizations>

</connection-customization>

#### Intégrer manuellement les attributs dans le code XML du fichier du classeur ou de la source de données

Vous pouvez intégrer manuellement les attributs de personnalisation dans la balise ‘connection’ dans le fichier .twb du classeur ou le fichier .tds de la source de données. Les attributs de personnalisation BigQuery apparaissent en gras dans l’exemple suivant pour les rendre plus faciles à voir.

##### Exemple d’attributs intégrés manuellement

`<connection CATALOG='publicdata' EXECCATALOG='some-project-123' REDIRECT_URI='some-url:2.0:oob' SCOPE='https://www.googleapis.com/auth/bigquery https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email' authentication='yes' bq-fetch-tasks='10' bq-large-fetch-rows='10000'bq_schema='samples' class='bigquery' connection-dialect='google-bql' connection-protocol='native-api' login_title='Sign in to Google BigQuery' odbc-connect-string-extras='' project='publicdata' schema='samples' server='googleapis.com/bigquery' server-oauth='' table='wikipedia' username=''>`

## Vérifier si votre classeur utilise SQL standard ou SQL hérité

En 2016, Google a mis à jour les API BigQuery de manière à prendre en charge SQL standard, en plus de prendre encore en charge BigQuery SQL (maintenant appelé SQL hérité). Depuis Tableau 10.1, le connecteur Google BigQuery a été mis à niveau de manière à prendre en charge SQL standard, en plus de SQL hérité. SQL standard permet aux utilisateurs du connecteur BigQuery d’utiliser des expressions de niveau de détail, d’obtenir une validation plus rapide des métadonnées et de sélectionner un projet de facturation avec la connexion.

Désormais, lorsque vous créez un classeur, Tableau prend en charge SQL standard par défaut. Tableau prend également en charge SQL hérité à l’aide de l’option Utiliser SQL hérité dans le volet Données. Par exemple, lorsque vous ouvrez un classeur qui a été créé à l’aide d’une version précédente de Tableau Desktop, et si votre classeur utilise SQL hérité, l’option Utiliser SQL hérité est sélectionnée.

Vous pouvez souhaiter configurer l’option Utiliser SQL hérité pour les raisons suivantes :

- Vous avez un classeur existant que vous souhaitez mettre à jour pour utiliser SQL standard afin d’écrire des expressions LOD ou tirer parti d’autres améliorations. Dans ce cas, assurez-vous que l’option Utiliser SQL hérité n’est pas sélectionnée.
- Vous créez un classeur qui doit se connecter à une vue SQL héritée. Étant donné que vous ne pouvez pas mélanger SQL hérité et SQL standard, vous devez sélectionner la case à cocher Utiliser SQL hérité pour que le classeur fonctionne.

Dans Google BigQuery, les vues sont écrites en SQL standard ou SQL hérité. Vous pouvez lier les vues écrites en SQL standard à des vues écrites en SQL standard, ou des vues écrites en SQL hérité à des vues écrites en SQL hérité, et vous pouvez lier dans une table des vues écrites dans l’une ou l’autre des versions SQL. Par contre, vous ne pouvez pas lier des vues écrites en SQL standard et des vues écrites en SQL hérité dans un seul classeur. Lorsque vous réunissez des vues, vous devez définir la case à cocher Utiliser SQL hérité en fonction du type de SQL utilisé dans la vue à laquelle vous vous connectez.

Remarque : Tableau Desktop assure une prise en charge limitée des données imbriquées si vous utilisez SQL hérité ou SQL standard. Par exemple, si la table contient des données imbriquées et que vous utilisez SQL hérité ou SQL standard, dans la page Source de données, l’option Actualiser maintenant ne fonctionnera pas.

Pour plus d’information sur la migration de SQL hérité à SQL standard, consultez [Migrating from legacy SQL](https://cloud.google.com/bigquery/sql-reference/migrating-from-legacy-sql) sur le site Web de Google Cloud Platform.

## Utiliser BigQuery BI Engine pour analyser les données

Vous pouvez utiliser BigQuery BI Engine pour effectuer des services d’analyse rapides et à faible latence et des analyses interactives avec des rapports et des tableaux de bord soutenus par BigQuery. Pour plus d’informations, notamment pour des instructions sur l’intégration de BigQuery BI Engine à Tableau, consultez la documentation de Google :[Analyser des données BigQuery avec BI Engine et Tableau Desktop](https://docs.cloud.google.com/bigquery/docs/analyze-data-tableau?hl=fr).

## Résoudre les problèmes Google BigQuery

### Connexions à plusieurs comptes

Lors de l’utilisation de la création Web ou de la publication sur le Web, vous ne pouvez pas utiliser plusieurs comptes Google BigQuery dans le même classeur. Vous pouvez avoir plusieurs connexions de compte Google BigQuery dans Tableau Desktop.

Lors de la publication des flux, les identifiants que vous utilisez pour vous connecter à Google BigQuery à l’étape de saisie doivent correspondre aux identifiants définis dans l’onglet Paramètres de la page Paramètres de Mon compte pour Google BigQuery dans Tableau Server ou Tableau Cloud. Si vous sélectionnez des identifiants différents ou aucun identifiant dans votre paramètre d’authentification lors de la publication du flux, le flux échoue avec une erreur d’authentification jusqu’à ce que vous modifiiez la connexion pour le flux dans Tableau Server ou Tableau Cloud afin que cette information corresponde.

### Création Web avec Internet Explorer 11 et Edge

Dans Internet Explorer 11 et Edge, vous ne pouvez pas accéder à un serveur à l’aide d’une connexion non sécurisée (http). Utilisez une connexion sécurisée (https) ou passez à un autre navigateur.

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.

- [Configurer Oauth pour Google](https://help.tableau.com/current/server/fr-ca/config_oauth_google.htm) - Configurer les connexions Oauth pour Tableau Server.
- [Connexions Oauth](https://help.tableau.com/current/online/fr-ca/protected_auth.htm) - Configurer les connexions Oauth pour Tableau Cloud.
- [Google BigQuery et Tableau : meilleures pratiques](https://www.tableau.com/fr-ca/learn/whitepapers/google-bigquery-tableau-best-practices) - Lisez le document technique de Tableau (inscription ou authentification requise)