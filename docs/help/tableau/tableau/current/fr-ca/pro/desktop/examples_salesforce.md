---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b3971da38820f939c59bcbba95ff17a9cc6f55f8927823aa98df9188b7f5b03d
title: Salesforce CRM
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_salesforce.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 609fa57f60fc67b75316b6e9358dd3715b633a89980555aead0bca1155fcaab0
description: Connect Tableau to Salesforce.com CRM data using OAuth and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Salesforce CRM

Cet article décrit comment connecter Tableau à des données Salesforce.com et configurer une source de données.

**Remarques :**  
\- Avec Tableau Desktop, OAuth est utilisé pour toutes les connexions. La connexion avec nom d’utilisateur et mot de passe n’est pas une option disponible.  
\- Tableau Prep Builder prend en charge la connexion aux données Salesforce.com. Par contre, les options de connecteur décrites dans cet article ne sont pas toutes prises en charge. Pour plus d’informations sur ce qui est pris en charge par Tableau Prep Builder, consultez [Connexion aux données Salesforce](https://help.tableau.com/current/prep/fr-ca/prep_connect.htm#salesforce_data) dans l’aide de Tableau Prep Builder.  
\- Tableau Desktop, Tableau Server et Tableau Cloud sont limités aux extraits lors de l’utilisation du connecteur Salesforce CRM.  

## Avant de vous connecter

Avant de commencer, rassemblez les informations de connexion suivantes :

- Identifiants pour la connexion au domaine Salesforce (Salesforce.com ou à un domaine personnalisé) à l’aide d’OAuth

## Recommandation

### Configurez un client OAuth personnalisé pour utiliser les stratégies informatiques de votre entreprise

Vous pouvez contrôler entièrement votre configuration OAuth en fonction de vos propres stratégies informatiques avec un client OAuth personnalisé. L’option d’utiliser votre propre client OAuth vous évite d’être lié aux cycles de publication de Tableau et au calendrier de rotation des clients OAuth de Tableau. Pour plus d’informations sur la configuration de votre propre client OAuth, consultez [Configurer OAuth personnalisé pour un site](https://help.tableau.com/current/server/fr-ca/config_oauth_sfdc.htm#configure-custom-oauth-for-a-site).

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion \> À un serveur, cliquez sur Plus... et sélectionnez Salesforce. Effectuez ensuite l’action suivante :
    
    1. Vérifiez que l’URL de l’instance est correcte. Le nom de connexion par défaut est login.salesforce.com.
    2. Cliquez sur Se connecter. Vous serez automatiquement redirigé vers l’URL spécifiée ci-dessus.
    3. Entrez vos identifiants de connexion pour Salesforce.com.
    4. Sélectionnez Connexion.
    5. Dans la boîte de dialogue Autoriser l’accès, cliquez sur Autoriser.
        
        Si la connexion échoue, vérifiez que les informations d’authentification sont correctes. Si la connexion ne s’établit toujours pas, cela signifie que votre ordinateur ne parvient pas à localiser le serveur ou que vous ne disposez pas de l’autorisation d’accès aux données concernées. Contactez votre administrateur réseau ou Salesforce.
2. Sur la page Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
    2. Sélectionnez une connexion standard ou créer votre propre connexion personnalisée.
        
        Sous Connexion standard, vous pouvez effectuer une sélection dans une liste de requêtes prédéfinies, qui représentent les objets couramment utilisés, et la faire glisser vers l’espace de travail. Ou, sous Table, vous pouvez sélectionner une table unique, qui inclut tout objet personnalisé que votre entreprise a créé, et la faire glisser vers l’espace de travail.
    3. Sélectionnez l’onglet de la feuille pour démarrer votre analyse.

### Connexion à un bac à sable ou à un domaine personnalisé

Vous pouvez également choisir de vous connecter à un autre domaine, tel qu’un bac à sable pour tester de nouvelles fonctionnalités, ou à une installation personnalisée qui n’est pas hébergée sur le domaine Salesforce principal.

1. Cliquez sur Se connecter comme indiqué ci-dessus pour accéder à la page login.salesforce.com.
2. Cliquez sur Utiliser un domaine personnalisé.
3. Entrez votre nouveau bac à sable ou domaine personnalisé, au format `[domain]--[sandbox name].sandbox`. Par exemple : `mycustomdomain4--qa.sandbox`.

### Travailler avec un sous-ensemble de colonnes

Depuis Tableau Desktop 2020.1, vous pouvez travailler avec un sous-ensemble de colonnes.

Si vous souhaitez sélectionner un sous-ensemble de colonnes avec lesquelles travailler, double-cliquez sur Nouvelle requête SQL personnalisée et utilisez cette syntaxe :

`SELECT <_column1_, _column2_, […]_columnN_> FROM <_table_>`

Par exemple, pour travailler avec trois colonnes de la table Org - Account Rep, Department et Cost Code - vous pouvez saisir :

`SELECT AccountRep, Department, CostCode from Org`

Pour plus d’informations, consultez [Se connecter à une requête SQL personnalisée](https://help.tableau.com/current/pro/desktop/fr-ca/customsql.htm).

### Actualiser les données Salesforce

Lorsque vous cliquez sur l’onglet de la feuille, Tableau importe les données en créant un extrait.

**Remarque :** L’extrait initial peut prendre un certain temps, selon le volume de données concerné.

Une fois l’extrait initial effectué, vous pouvez effectuer une actualisation complète ou incrémentielle de l’extrait. Les actualisations incrémentielles pour les données Salesforce incluent tout objet Salesforce qui a été ajouté ou modifié depuis la dernière actualisation incrémentielle. Les résultats retournés sont limités aux 30 derniers jours.

Pour actualiser, sélectionnez Données\> \[nom de la source de données\] > Extraire\> Actualisation (Incrémentielle)| Actualisation (Complète).

**Remarque :** L’option d’actualisation incrémentielle ne prend pas en charge les SQL personnalisés.

## Utiliser des accélérateurs

Vous pouvez utiliser un accélérateur pour créer rapidement des modèles de tableaux de bord informatifs conçus spécifiquement pour les métriques métier clés sur Tableau Desktop et Tableau Cloud. Pour plus d’informations, consultez [Utiliser des accélérateurs pour visualiser rapidement des données](https://help.tableau.com/current/pro/desktop/fr-ca/accelerators.htm).

## Utiliser les jointures dans Salesforce

Lorsque vous configurez la source de données dans la page Source de données, au moment où vous faites glisser une table vers l’espace de travail, la liste des tables que vous pouvez sélectionner pour la jointure est filtrée. Vous pouvez créer des jointures sur n’importe quel champ de type chaîne, ainsi que sur les champs qui sont des références contraintes entre les tables. (Seules les jointures gauche et interne sont prises en charge.) Vous pouvez également ajouter des jointures ultérieurement. Pour plus d’informations, consultez [Lier vos données](https://help.tableau.com/current/pro/desktop/fr-ca/joining_tables.htm).

Notez que les connexions Salesforce ne prennent pas en charge les jointures sans équivalence et doivent utiliser l’opérateur d’égalité (=).

### Limitations des jointures entre bases de données avec Salesforce

Salesforce prend également en charge la combinaison de tables issues de bases de données différentes en créant une jointure entre bases de données. Pour plus d’informations, consultez la section « Combiner des tables provenant de bases de données différentes » dans [Lier vos données](https://help.tableau.com/current/pro/desktop/fr-ca/joining_tables.htm).

Lorsqu’une connexion Salesforce est incluse dans une source de données multiconnexion, la source de données ne prend pas en charge les fonctionnalités suivantes :

- Connexions en direct
- Filtres d’extrait
- Mises à jour incrémentielles de l’extrait
- Affichage de vos données dans la grille de données

## Résolution des problèmes liés aux connexions Salesforce

Tableau exploite les différentes liaisons API de force.com pour se connecter aux données de Salesforce.com, de Force.com et de Database.com. Ces services présentent des restrictions quant au type et au volume de données auxquels vous pouvez accéder à un moment donné. Si vous ne parvenez pas à vous connecter, la liste de restrictions d’usage suivante peut vous aider à trouver une solution.

### Configuration du compte entreprise et du profil utilisateur

Afin que Tableau puisse se connecter aux données Salesforce, toutes les options suivantes doivent être activées à la fois sur votre compte entreprise et sur votre profil utilisateur :

- OAuth pour se connecter
- REST API pour l’obtention des métadonnées
- BULK API pour le téléchargement d’objets.
- L’API REST pour le téléchargement d’objets non pris en charge par l’API BULK
- Les API SOAP de réplication pour récupérer des modifications dans les données

Afin d’optimiser les performances et de veiller à ce que les API soient disponibles pour tous ses clients, Salesforce.com répartit la charge en limitant le nombre de demandes API simultanées ainsi que le nombre global de demandes API. Une erreur survient lorsque ces limites sont atteintes lors d’une connexion via Tableau. Consultez la documentation du développeur Salesforce.com pour en apprendre davantage sur ces limites.

Remarque : Certaines éditions de Salesforce peuvent ne pas avoir d’accès API du tout. Contactez votre administrateur Salesforce pour vérifier que votre compte dispose de droits d’accès à la liste d’API ci-dessus.

### Erreurs durant l’extrait

Lorsque vous vous connectez à Salesforce en utilisant Tableau, les données sont automatiquement extraites dans un fichier d’extrait de données Tableau Data Extract. Dans certains cas, des champs ne peuvent pas être extraits en raison de limitations de caractères. Plus précisément, les champs de texte comportant plus de 4 096 caractères et les champs calculés ne seront pas inclus dans cet extrait. Si vos données contiennent des champs calculés, il faudra les recréer dans Tableau une fois l’extrait créé.

De plus, Force.com applique des restrictions sur les requêtes API à partir de 10 000 caractères au total.

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.

- [5 manières de maximiser vos données Salesforce](https://www.tableau.com/fr-ca/learn/whitepapers/5-ways-maximize-your-salesforce-data) (en anglais) - Lisez le document technique de Tableau (inscription ou authentification requise).