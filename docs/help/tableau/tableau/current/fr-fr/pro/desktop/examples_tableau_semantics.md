---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc4aa0d6f47fb6505bcc7e478feba9dcc9d1a434edd79cf5ad64a242aeae3ae2
title: Sémantique Tableau
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/examples_tableau_semantics.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/examples_tableau_semantics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 76481cc9e23c180022fef2f2ca36c3927822846b8ff59fc3340498bef9bb25f4
description: Connect Tableau to Tableau Semantics models in Data 360 and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Sémantique Tableau

> [!WARNING]
> 
> Depuis le 14 octobre 2025, Data Cloud a été rebaptisé « Data 360 ». Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

Data Cloud et Tableau Next prennent en charge la création de modèles sémantiques à l’aide de la plate-forme [Sémantique Tableau](https://www.tableau.com/fr-fr/blog/what-is-tableau-semantics).Pour plus d’informations, consultez [Création d’un modèle sémantique dans Tableau Semantics](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_new.htm&type=5) et [À propos des modèles sémantiques](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_new.htm&type=5).

Ces modèles sémantiques peuvent être utilisés directement dans Data Cloud et Tableau Next, ou également comme source de données dans Tableau.

Le connecteur Sémantique Tableau a été publié avec Tableau Desktop 2025.2.Ce connecteur connecte de manière transparente Tableau aux modèles de Sémantique Tableau créés dans Data Cloud ou Tableau Next, et est disponible pour Tableau Desktop et Tableau Cloud.

## Connexion dans Tableau Cloud ou Tableau Desktop

Effectuez les étapes suivantes pour vous connecter à un modèle Sémantique Tableau dans Tableau Cloud ou Tableau Desktop (à partir de la version 2025.2).Les premières étapes sont les mêmes que pour le connecteur Data Cloud.

1. Ouvrez le menu **Données**, puis **Nouvelle source de données**.(Si vous venez de lancer Tableau Desktop, ignorez cette étape.)
2. Dans le volet **Connexion**, sous la section **À un serveur**, sélectionnez **Sémantique Tableau**.
3. Connectez-vous et autorisez l’accès lorsque vous y êtes invité.
    
    > [!TIP]
    > 
    > L’URL de l’instance doit être l’URL nommée, par exemple `https://mycompany.my.salesforce.com`, et non pas `login.salesforce.com` ou une URL contenant le mot « lightning ».L’URL de votre instance se trouve sur la page Mon domaine dans la configuration de Salesforce.Depuis votre organisation Salesforce : cliquez sur **l’icône d’engrenage** (Configuration).Dans la zone de recherche rapide, recherchez et sélectionnez **Mon domaine**.Recherchez le champ **URL de Mon domaine actuel** .
4. Sélectionnez l’espace de données.

## Connexion dans Tableau Server

Effectuez les étapes suivantes pour [connecter Tableau Server à Salesforce Data Cloud](https://help.tableau.com/current/server/fr-fr/config_oauth_sfdc_cdp.htm).

## Utiliser le connecteur Sémantique Tableau

Un modèle sémantique, par définition, ne se limite pas aux seules données.Les informations sémantiques contenues dans le modèle sont également transmises via le connecteur à l’aide de requêtes sémantiques.Les requêtes sémantiques utilisent une syntaxe de requête qui ne spécifie pas comment obtenir les données (quelles jointures, méthodes d’agrégation, etc.) mais qui, au lieu de cela, demande les données nécessaires et confie la suite des opérations au modèle sémantique source.

Les extraits ne sont pas disponibles pour Sémantique Tableau en raison du nombre de fonctionnalités qui reposent sur le modèle de données source.

Le fonctionnement des connecteurs sémantiques est légèrement différent de celui des connecteurs standard.Certaines fonctionnalités Tableau sont affectées par l’utilisation d’une source de données sémantique.Ce phénomène est similaire aux limitations ou différences de fonctionnement en cas d’[utilisation de sources de données multidimensionnelles](https://help.tableau.com/current/pro/desktop/fr-fr/cubes.htm#tableau-features-that-are-affected-when-you-use-a-cube-data-source) et est dû au contrôle conservé par la technologie source.

La plupart des fonctionnalités fonctionneront comme prévu, mais les comportements peuvent différer dans certains cas.Parfois, la fonctionnalité de Tableau peut être superposée au modèle sémantique, mais il arrive qu’elle soit entièrement bloquée.

De nombreuses fonctionnalités sémantiques fonctionnent normalement, y compris (mais sans s’y limiter) :

- Classes
- Champs calculés – certaines limitations s’appliquent : ATTR et les fonctions utilisateur ne sont pas disponibles
- Dates personnalisées
- Duplication d’un champ – certaines limitations s’appliquent : la modification d’une copie n’est pas disponible pour les calculs à partir du modèle sémantique
- Propriétés de champ – conversion entre mesure et dimension, ou continu et discret
- Champs géographiques
- Groupes
- Masquage de champs
- Hiérarchies
- Rôle d’image pour les champs d’URL
- Organisation du volet Données par table ou dossiers
- Ré-aliasing des membres du champ
- Renommage de champs
- Tri
- Définition des couleurs et des formes par défaut
- Scission de champs

Les sources de données utilisant le connecteur Sémantique Tableau peuvent être publiées sur Tableau Cloud ou Tableau Server.

### Fonctionnalité de superposition

Les fonctionnalités de Tableau peuvent parfois être superposées sur la source du modèle sémantique.Cela s’applique généralement aux fonctionnalités créées dans le modèle sémantique, mais pouvant être modifiées dans Tableau.

Les fonctionnalités qui étaient à l’origine créées dans le connecteur sémantique mais qui peuvent être étendues (créées, éditées ou modifiées) dans Tableau incluent :

- Les **descriptions des champs** peuvent être modifiées ou créées localement.
- L’**agrégation par défaut** est tirée du modèle sémantique mais peut être modifiée dans Tableau.Cela n’affecte que l’agrégation par défaut lorsque le champ est utilisé dans une visualisation Tableau.
- Le **tri par défaut**, comme tout tri dans une visualisation, est effectué par Tableau et n’est pas renvoyé à la source.
- Le **format de nombre** est tiré du modèle sémantique mais peut être modifié dans Tableau.
- La **modification du type de données** peut être autorisée, selon l’origine du champ :
    - Pour les champs du modèle sémantique, les utilisateurs doivent apporter les modifications aux types de données dans la source plutôt que dans Tableau
    - Pour les champs créés dans Tableau, le type de données peut être modifié dans Tableau.
- Les **paramètres** de la source du modèle sémantique restent disponibles et de nouveaux paramètres peuvent être ajoutés localement dans Tableau.

Si ces définitions sémantiques sont modifiées dans le modèle sous-jacent, les mises à jour ne sont pas appliquées à Tableau car Tableau a revendiqué le contrôle local.Pour rétablir les définitions du modèle source, effacez ou rétablissez la définition (par exemple en effaçant le tri ou en rétablissant le nom du champ).Dans certains cas, par exemple pour récupérer la description d’un champ ou d’un paramètre, supprimez la description du champ ou bien le paramètre, puis actualisez ou rechargez la source de données.

### Fonctionnalité contrôlée par le modèle sémantique

Les définitions de modèles sémantiques sont parfois prioritaires et bloquent les personnalisations Tableau.Cela s’applique généralement aux fonctionnalités spécifiques à la sémantique, telles que la modification des types de données.Tableau respecte les définitions du modèle sémantique et n’autorise pas les modifications localement.

Fonctionnalités non disponibles lors de l’utilisation d’un connecteur sémantique :

- Les **ensembles** ne peuvent pas être créés dans Tableau, et les ensembles créés dans le modèle sémantique ne sont pas disponibles dans Tableau.
- Les **champs combinés** ne peuvent pas être créés dans Tableau, et les champs combinés créés dans le modèle sémantique ne sont pas disponibles dans Tableau.
- La **modification du type de données** peut être autorisée, selon l’origine du champ :
    - Pour les champs du modèle sémantique, les utilisateurs doivent apporter les modifications aux types de données dans la source plutôt que dans Tableau
    - Pour les champs créés dans Tableau, le type de données peut être modifié dans Tableau.
- Les **calendriers personnalisés** ne sont pas disponibles.
- Les **mesures désagrégées** ne sont pas disponibles car le connecteur sémantique transmet les données agrégées dans Tableau.
- L’option **Afficher les données sous-jacentes** n’est pas disponible car le connecteur sémantique transmet des données agrégées à Tableau.
- Les fonctionnalités de **transformation des données** telles que les permutations ou la fusion de champs discordants après une union ne sont pas disponibles.
- Les **filtres contextuels** ne peuvent pas être créés, contrairement à d’autres types de filtres.
- Les calculs spécifiques ne sont pas disponibles, y compris la fonction **ATTR()** et les **fonctions utilisateur**.

Certaines fonctionnalités des sources de données dans leur ensemble ne sont pas non plus disponibles, notamment :

- Fusion des données
- Extraction d’une source de a données
- Remplacement d’une source de données

Quand les ensembles ne s’étendent pas au-delà de ce que l’on pourrait considérer comme de la sémantique ou de ce qui est manifestement lié aux ensembles, il y a des ramifications.Certaines fonctionnalités natives de Tableau reposent sur des ensembles sous-jacents.Les ensembles n’étant pas disponibles pour les connecteurs sémantiques, certaines fonctionnalités supplémentaires ne sont pas disponibles dans Tableau.Il s’agit notamment des éléments suivants :

- Actions de filtre
    - Notez que les actions de filtre peuvent créer leur ensemble sous-jacent, mais il ne sera pas valide.
- Options de filtre Conserver uniquement/Exclure
- Utilisation d’une visualisation comme filtre dans un tableau de bord
- Filtres de visualisation dans une infobulle