---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd16420e7a5f822410e753957b9d3060b1d6c0cdd56d47ec1d898b620de7b880
title: Google Analytics 4
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/examples_googleanalytics_4.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/examples_googleanalytics_4.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c723953f40062a744fb90dc6f04b41a74668b320d8faaa7621ad2a58da41e55
description: Connect Tableau to Google Analytics 4 and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Google Analytics 4

**Remarque :** Tableau adhère à la Politique des données [Google’s API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy) et aux Exigences d’utilisation limitée lors de l’utilisation ou du transfert d’informations des API Google vers d’autres applications.

Cet article décrit comment connecter Tableau à des données Google Analytics 4 et configurer la source de données.

## Avant de commencer

Avant de démarrer, rassemblez les informations de connexion suivantes :

- Adresse e-mail et mot de passe Google Analytics

## Recommandation

### Configurer un client OAuth personnalisé pour utiliser les stratégies informatiques de votre entreprise

Vous pouvez contrôler entièrement votre configuration OAuth en fonction de vos propres politiques informatiques avec un client OAuth personnalisé. L’option d’utiliser votre propre client OAuth vous évite d’être lié aux cycles de publication de Tableau et au calendrier de rotation des clients OAuth de Tableau. Pour plus d’informations sur la configuration de votre propre client OAuth, consultez [Configurer OAuth personnalisé pour un site](https://help.tableau.com/current/server/fr-fr/config_oauth_google.htm#custom).

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous **Connexion**, sélectionnez **Google Analytics 4** de la liste des **Connecteurs supplémentaires**.
2. Sélectionnez **Installer et redémarrer Tableau** pour installer le connecteur.
3. Après le redémarrage de Tableau, sous **Connexion**, sélectionnez **Google Analytics 4** dans la liste des connecteurs installés.
4. Connectez-vous à l’aide de votre adresse de messagerie et de votre mot de passe.
5. Cochez la case d’autorisation pour autoriser Tableau à voir et à télécharger vos données Google Analytics.
6. Suivez les étapes de la fenêtre de dialogue Google Analytics 4 pour terminer la connexion.

1. Sélectionnez un **Compte** et une **Propriété**.
2. Dans**Plage de dates**, sélectionnez une plage de dates par défaut ou des dates spécifiques.

La plage de dates peut être des dates de début et de fin fixes, par rapport à une date de début fixe ou par rapport à la date d’actualisation (c’est-à-dire la date actuelle à laquelle la connexion est créée ou actualisée).

4. Ajoutez des dimensions et des métriques (mesures).
    
    **Remarque :** certaines dimensions et mesures ne peuvent pas être utilisées ensemble. Pour plus d’informations, voir [Dimensions & Metrics Reference](https://ga-dev-tools.google/ga4/dimensions-metrics-explorer/) sur le site Web des développeurs Google.
5. Vérifiez vos attributs de connexion et sélectionnez **Connexion**.

1. (Facultatif) Sélectionnez le nom de la **Source de données** par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau.
    
    Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
2. Sélectionnez l’onglet de la feuille pour démarrer votre analyse. Après que vous avez sélectionné l’onglet de la feuille, Tableau importe les données en créant un extrait.

**Remarque :** Tableau Desktop prend uniquement en charge des extraits pour Google Analytics 4. Pour mettre à jour les données, actualisez l’extrait. Pour plus d’informations, consultez [Extraire vos données](https://help.tableau.com/current/pro/desktop/fr-fr/extracting_data.htm).

## Résoudre les problèmes liés à Google Analytics 4

### Types de rapport

Le connecteur Google Analytics 4 s’appuie sur les fonctionnalités de base de création de rapports de base de l’API Google Analytics Data. Les rapports Cohort, Pivot, Realtime et Funnel ne sont pas pris en charge actuellement.

## Quotas

L’utilisation du connecteur Google Analytics 4 est soumise aux quotas de l’API Google Analytics Data dans la catégorie Core quota. Vous trouverez des détails supplémentaires dans le Guide [Google Analytics Data API guide](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas).

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/public/desktop/fr-fr/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/public/desktop/fr-fr/design_and_analyze.htm) – Lancez votre analyse de données.

[5 conseils pour utiliser Google Analytics plus efficacement](https://www.tableau.com/fr-fr/learn/whitepapers/5-tips-get-more-google-analytics) (en anglais) - Lisez le livre blanc de Tableau (inscription ou authentification requise).