---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e21bb4835ce6b86af7f2b33e35959f88d4443813e42c4c44a44f32e3655a27f3
title: Sémantique Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_tableau_semantics.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_tableau_semantics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9edb282f51bdaba40a1a4554f0667cb6702ff51f5d1b1f0238536749bda23dbe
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
> Le 14 octobre 2025, Data Cloud a été rebaptisé Data 360. Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

Data Cloud et Tableau Next prennent en charge la création de modèles sémantiques à l’aide de la plateforme [Sémantique Tableau](https://www.tableau.com/fr-ca/blog/what-is-tableau-semantics). Pour plus d’informations, consultez les rubriques [Créer un modèle sémantique dans Tableau Sémantique](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_new.htm&type=5) et [À propos des modèles sémantiques](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_new.htm&type=5).

Ces modèles sémantiques peuvent être utilisés directement dans Data Cloud et dans Tableau Next, ou servir de source de données dans Tableau.

Le connecteur Tableau Sémantique a été publié avec Tableau Desktop 2025.2. Ce connecteur assure une intégration transparente entre Tableau et les modèles sémantiques créés dans Data Cloud ou Tableau Next. Il est disponible pour Tableau Desktop et Tableau Cloud.

## Se connecter à Tableau Cloud ou Tableau Desktop

Suivez la procédure ci-dessous pour vous connecter à un modèle Tableau Sémantique dans Tableau Cloud ou Tableau Desktop (2025.2 et versions ultérieures). Les premières étapes sont identiques à celles du connecteur Data Cloud.

1. Ouvrez le menu « **Données** », puis choisissez l’option « **Nouvelle source de données** ». (Si vous venez de lancer Tableau Desktop, ignorez cette étape.)
2. Dans le volet « **Connexion** », dans la section « **À un serveur** », sélectionnez « **Sémantique Tableau** ».
3. Connectez-vous et autorisez l’accès lorsque vous y êtes invité.
    
    > [!TIP]
    > 
    > L’URL de l’instance doit être l’URL nommée, comme `https://mycompany.my.salesforce.com` et non `login.salesforce.com` ou une URL contenant le mot « lightning ». L’URL de votre instance se trouve sur la page Mon domaine dans la configuration de Salesforce. Depuis votre organisation Salesforce : Cliquez sur **l’icône d’engrenage** (Configuration). Dans la zone Recherche rapide, recherchez et sélectionnez **Mon domaine**. Recherchez le champ **URL de Mon domaine actuel**.
4. Sélectionnez l’espace de données.

## Se connecter à Tableau Server

Suivez les étapes pertinentes pour [Connecter Tableau Serveur à Salesforce Data Cloud](https://help.tableau.com/current/server/fr-ca/config_oauth_sfdc_cdp.htm).

## Utiliser le connecteur Sémantique Tableau

Par définition, un modèle sémantique va au-delà des simples données. Les informations sémantiques contenues dans le modèle sont également récupérées par le connecteur à l’aide de requêtes de métadonnées sémantiques. Les requêtes sémantiques utilisent une syntaxe d’interrogation qui ne spécifie pas comment obtenir les données (jointures, agrégations, etc.), mais qui demande plutôt les données nécessaires et délègue l’exécution au modèle sémantique source.

Les extraits ne sont pas disponibles pour Sémantique Tableau, car la fonctionnalité dépend en grande partie du modèle de données source.

Il existe de légères différences de fonctionnement entre les connecteurs sémantiques et les connecteurs standards. Certaines fonctionnalités de Tableau sont affectées lors de l’utilisation d’une source de données sémantique. Cela s’apparente aux limitations ou aux différences de fonctionnement rencontrées avec les [sources de données multidimensionnelles](https://help.tableau.com/current/pro/desktop/fr-ca/cubes.htm#tableau-features-that-are-affected-when-you-use-a-cube-data-source), et s’explique par le contrôle exercé par la technologie source.

La plupart des fonctionnalités se comporteront de manière habituelle, mais certains comportements pourraient différer. Parfois, les fonctionnalités de Tableau peuvent s’ajouter au modèle sémantique, mais dans d’autres cas, elles sont complètement bloquées.

Plusieurs fonctionnalités sémantiques opèrent normalement, y compris (mais sans s’y limiter) :

- Classes
- Champs calculés - avec certaines limitations : Les fonctions ATTR et les fonctions utilisateur ne sont pas disponibles
- Dates personnalisées
- Duplication d’un champ - avec certaines limitations : L’option « Modifier une copie » n’est pas disponible pour les calculs provenant du modèle sémantique
- Propriétés du champ - conversion entre mesure et dimension, ou entre continu et discret
- Champs géographiques
- Groupes
- Masquage des champs
- Hiérarchies
- Rôle d’image pour les champs d’URL
- Organiser le volet Données par table ou par dossiers
- Réattribution d’alias pour les membres des champs
- Renommage des champs
- Tri
- Définition des couleurs et des formes par défaut
- Fractionnement des champs

Les sources de données utilisant le connecteur Sémantique Tableau peuvent être publiées dans Tableau Cloud ou dans Tableau Server.

### Fonctionnalité superposée

Tableau peut parfois superposer ses fonctionnalités à la source du modèle sémantique. Cela s’applique généralement aux fonctionnalités créées dans le modèle sémantique, mais pouvant être modifiées dans Tableau.

Les fonctionnalités initialement créées dans le modèle sémantique, mais qui peuvent être étendues (créées, éditées ou modifiées) dans Tableau, incluent :

- **Les descriptions des champs** peuvent être modifiées ou créées localement.
- **L’agrégation par défaut** est héritée du modèle sémantique, mais peut être modifiée dans Tableau. L’impact est limité à l’agrégation par défaut lorsque le champ est utilisé dans une visualisation Tableau.
- **Le tri par défaut**, comme tout tri dans une visualisation, est effectué par Tableau et n’est pas renvoyé à la source.
- **Le format de nombre** est hérité du modèle sémantique, mais peut être modifié dans Tableau.
- **La modification du type de données** peut être autorisée, selon l’origine du champ :
    - Pour les champs provenant du modèle sémantique, les utilisateurs doivent modifier les types de données directement à la source plutôt que dans Tableau
    - Pour les champs créés dans Tableau, le type de données peut être modifié dans Tableau.
- **Les paramètres** de la source du modèle sémantique restent disponibles, et de nouveaux paramètres peuvent être ajoutés localement dans Tableau.

Si ces définitions sémantiques sont modifiées dans le modèle sous-jacent, les mises à jour ne sont pas appliquées à Tableau, car celui-ci en a pris le contrôle local. Pour rétablir les définitions provenant du modèle source, effacez ou rétablissez la définition (par exemple, en effaçant le tri ou en rétablissant le nom du champ). Dans certains cas, par exemple pour récupérer la description d’un champ ou d’un paramètre, supprimez la description du champ ou le paramètre, puis actualisez ou rechargez la source de données.

### Fonctionnalité contrôlée par le modèle sémantique

Parfois, les définitions du modèle sémantique sont prioritaires et bloquent les personnalisations Tableau. Cela s’applique généralement aux fonctionnalités spécifiques au modèle sémantique, comme la modification des types de données. Tableau respecte les définitions du modèle sémantique et n’autorise pas les modifications locales.

Fonctionnalités non disponibles lors de l’utilisation d’un connecteur sémantique :

- **Les ensembles** ne peuvent pas être créés dans Tableau. Aussi, les ensembles créés dans le modèle sémantique ne sont pas disponibles dans Tableau.
- **Les champs combinés** ne peuvent pas être créés dans Tableau. Aussi, les champs combinés créés dans le modèle sémantique ne sont pas disponibles dans Tableau.
- **La modification du type de données** peut être autorisée, selon l’origine du champ :
    - Pour les champs provenant du modèle sémantique, les utilisateurs doivent modifier les types de données directement à la source plutôt que dans Tableau
    - Pour les champs créés dans Tableau, le type de données peut être modifié dans Tableau.
- **Les calendriers personnalisés** ne sont pas disponibles.
- **Les mesures désagrégées** ne sont pas disponibles, car le connecteur sémantique transmet des données agrégées à Tableau.
- **L’affichage des données sous-jacentes** n’est pas disponible, car le connecteur sémantique transmet des données agrégées à Tableau.
- Les fonctionnalités de **transformation des données**, comme la permutation et la fusion de champs incompatibles après une union, ne sont pas disponibles.
- **Les filtres contextuels** ne peuvent pas être créés, contrairement à d’autres types de filtres.
- Certains calculs ne sont pas disponibles, notamment la fonction **ATTR()** et les **fonctions utilisateur**.

Certaines fonctionnalités des sources de données dans leur ensemble sont également indisponibles, notamment :

- Fusion des données
- Extraction d’une source de données
- Remplacement d’une source de données

La non-disponibilité des ensembles qui dépassent le cadre strict de la sémantique ou des fonctionnalités explicitement associées aux ensembles a certaines conséquences. Certaines fonctionnalités natives de Tableau s’appuient sur des ensembles en arrière-plan. Les ensembles n’étant pas disponibles pour les connecteurs sémantiques, certaines fonctionnalités complémentaires sont inaccessibles dans Tableau. Il s’agit notamment de :

- Actions de filtre
    - Notez que les actions de filtre peuvent créer leur ensemble sous-jacent, mais cet ensemble sera non valide.
- Options Conserver uniquement/Filtre de valeurs à exclure
- Utiliser une visualisation comme filtre dans un tableau de bord
- Filtres de visualisation dans une infobulle