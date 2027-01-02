---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e497486a2c8cf08d2484ab069eedd6b75e2d593f2901ad66309b5392f89e312f
title: Salesforce Data 360
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_data_cloud.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 126fef9bb325412eda4c458ac173afe52108d9654c9e1a2370fb1ce149409ab4
description: Connect Tableau to Salesforce Data 360 (formerly Data Cloud) and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Data Cloud
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Salesforce Data 360

> [!WARNING]
> 
> Le 14 octobre 2025, Data Cloud a été rebaptisé Data 360. Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

Le connecteur Salesforce Data Cloud a été publié avec Tableau Desktop 2023.2. Ce connecteur connecte de manière transparente Tableau à Data Cloud. Il est également disponible pour Tableau Desktop, Tableau Cloud, Tableau Server et Tableau Prep. Par rapport à l’ancien connecteur CDP, le connecteur Salesforce Data Cloud affiche les étiquettes des objets au lieu des noms d’API, est alimenté par des requêtes accélérées et il est plus facile de s’y connecter.

**Remarque :** Data Cloud était auparavant appelé Customer Data Platform (CDP). Le connecteur Customer Data Platform est devenu obsolète en octobre 2023. Il a été rendu indisponible pour les nouvelles connexions dans Tableau Desktop 2024.2 et a été entièrement supprimé de Tableau Desktop à partir de la version 2024.3. Les ressources existantes qui utilisent le connecteur CDP doivent être recréés à l’aide du connecteur Salesforce Data Cloud.

Si vous utilisez Tableau Desktop 2023.1 ou une version antérieure, consultez [Tableau Desktop (2023.1 et versions antérieures)](#Tableau).

## Tableau Desktop (2023.2 et versions ultérieures)

Suivez les étapes ci-dessous pour vous connecter à Salesforce Data 360.

1. Dans le menu Données, sélectionnez Nouvelle source de données. (Si vous venez de lancer Tableau Desktop, ignorez cette étape.)
2. Dans le volet Connexion, dans la section Vers un serveur, sélectionnez Salesforce Data Cloud.
3. Connectez-vous et autorisez l’accès lorsque vous y êtes invité.
4. Sélectionnez l’Espace de données. Les espaces de données représentent une ségrégation logique des données dans Data Cloud. Les espaces de données n’existaient pas avant la version de Salesforce de juin 2023.
5. Si vous utilisez Tableau Desktop 2024.1 ou une version ultérieure, utilisez Objet pour filtrer par type d’objet Data Cloud ou sélectionnez Tous les objets.

## Tableau Desktop (2023.1 et versions antérieures)

> [!WARNING]
> 
> **Avertissement :** La plateforme de données client (CDP) est obsolète depuis octobre 2023. Elle a été rendue indisponible pour les nouvelles connexions dans Tableau Desktop 2024.2 et a été entièrement supprimée de Tableau Desktop à partir de la version 2024.3. Les ressources existantes qui utilisent le connecteur CDP doivent être recréés à l’aide du connecteur Salesforce Data Cloud.

### Étape 1 : Installer le pilote JDBC de Salesforce Data Cloud

**Remarque :** La version 2023.1 de Tableau Desktop est uniquement compatible avec le pilote JDBC version 18 ou une version ultérieure.

1. Téléchargez le pilote JDBC (fichier Salesforce-CDP-jdbc-\[version\].jar) le plus récent à partir du site GitHub de téléchargement de Salesforce CDP : [Salesforce-CDP-jdbc](https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases).
2. Déplacez le fichier Salesforce-CDP-jdbc-\[version\].jar téléchargé vers l’emplacement suivant :

- Windows : `C:\Program Files\Tableau\Drivers`
- macOS : `/Users/[user]/Library/Tableau/Drivers`

**Remarque :** Affichez les dossiers pour les afficher.

### Étape 2 : Faciliter l’accès de Tableau à Salesforce

Tableau utilise la fonctionnalité « Application connectée » pour établir une connexion à Salesforce. L’accès est limité aux utilisateurs Salesforce auxquels ont été attribués des ensembles d’autorisations ou des profils spécifiques, lorsque Salesforce est configuré comme décrit dans [Comment contrôler l’accès à Salesforce depuis Tableau](https://help.salesforce.com/s/articleView?id=004691758&type=1) dans la base de connaissances de Salesforce.

### Étape 3 : Se connecter à Salesforce Data 360 dans Tableau Desktop

1. Lancez Tableau Desktop (2021.1 et version ultérieure).
2. Accédez à Connexion,un serveur, et sélectionnez Salesforce CDP.
3. Dans la boîte de dialogue Salesforce CDP, confirmez que _OAuth_ est sélectionné dans la section Authentification et que _https://login.salesforce.com_ est sélectionné dans la section URL de l’instance OAuth.
4. Sélectionnez Se connecter pour ouvrir un volet dans un navigateur Web.
5. Connectez-vous à Salesforce à l’aide de votre nom d’utilisateur et votre mot de passe.
6. Sélectionnez Autoriser.
7. Fermez le volet du navigateur.

Tableau Desktop est désormais connecté à Salesforce Data 360 et vous pouvez effectuer des opérations sur Tableau.

## Tableau Cloud et Tableau Server

La connexion à l’aide de la création Web Tableau Cloud est similaire à celle de Tableau Desktop.

- **Tableau Cloud :** [Connecter la création Web Tableau Cloud à Data Cloud](https://help.tableau.com/current/online/fr-ca/config_oauth_sfdc_cdp_online.htm)

Tableau Server nécessite une configuration supplémentaire. Utilisez les liens suivants pour en savoir plus.

- **Tableau Server (Windows)** : [Connecter Tableau Server à Data Cloud](https://help.tableau.com/current/server/fr-ca/config_oauth_sfdc_cdp.htm)
- **Tableau Server (Linux)** : [Connecter Tableau Server à Data Cloud](https://help.tableau.com/current/server-linux/fr-ca/config_oauth_sfdc_cdp.htm)

## Étapes suivantes

### Utiliser des accélérateurs pour des informations rapides sur les données

Vous pouvez visualiser rapidement vos données à l’aide d’accélérateurs. Les accélérateurs Tableau sont des tableaux de bord prédéfinis qui vous permettent de commencer rapidement votre analyse de données. Adaptés à des industries spécifiques et à des applications d’entreprise. Les accélérateurs sont créés avec des échantillons de données que vous pouvez remplacer par vos propres données, ce qui vous permet de découvrir des données exploitables avec un minimum de configuration. Des accélérateurs sont disponibles sur [Tableau Exchange](https://exchange.tableau.com/). Pour plus d’informations sur les accélérateurs, consultez [Utiliser des accélérateurs pour visualiser rapidement les données](https://help.tableau.com/current/online/fr-ca/accelerators.htm). Vous voudrez peut-être essayer certains des accélérateurs Salesforce Data Cloud suivants.

#### Accélérateur de résolution d’identité Salesforce Data Cloud

Vous pouvez utiliser l’accélérateur de résolution d’identité pour découvrir comment la résolution d’identité dans Salesforce Data Cloud fonctionne pour votre entreprise. Vous pouvez afficher vos sources ingérées, leur contribution à des individus unifiés et leur composition. Pour plus d’informations, consultez [Résolution de l’identité Salesforce Data Cloud](https://exchange.tableau.com/products/624).

#### Accélérateur de campagne de marketing par courriel Salesforce Data Cloud

Avec l’accélérateur de campagne de marketing par courriel CDP, vous pouvez surveiller l’efficacité de vos campagnes par courriel de bout en bout. Vous pouvez explorer les campagnes qui ont le taux de conversion le plus élevé, les tendances des courriels au fil du temps, etc. Pour plus d’informations, consultez [Campagnes de marketing par courriel Salesforce Data Cloud](https://exchange.tableau.com/products/688).

#### Accélérateur d’engagement client de Salesforce Data Cloud

Cet accélérateur est un tableau de bord exploratoire qui donne aux équipes marketing et commerciales une vue complète des niveaux d’engagement des clients sur les canaux suivants.

- Ventes
- Courriel
- Messagerie (SMS)
- Site Web
- Notifications poussées

L’accélérateur aide ces équipes à sélectionner les meilleurs canaux pour interagir avec le client, développer des messages pertinents et créer des expériences client positives pour accroître la fidélité et la rétention. Pour plus d’informations, consultez [Accélérateur d’engagement client de Salesforce Data Cloud](https://exchange.tableau.com/products/727).

### Voir également :

- Aide de Salesforce : [Configurer Tableau dans Customer Data Platform](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=fr_ca)
- Aide de Salesforce : [Utiliser les données de Customer Data Platform dans Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=fr_ca)