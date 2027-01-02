---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f7e0797df728b22160c8668d997334b9a36f7e0eec5f6e884401fbb2a8e63f00
title: Optimiser les fonctions d’attributs utilisateur (UAF) avec les composants Web Lightning de Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/lwc_uaf.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/lwc_uaf.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 51990c167f16c5e61cff4e6391f842f43774bc480260763587009b58ac3021a4
description: Use User Attribute Functions (UAF) with Tableau Lightning web components for row-level security.
---
[Passer au contenu principal](#main-content)

# Optimiser les fonctions d’attributs utilisateur (UAF) avec les composants Web Lightning de Tableau

Vous pouvez optimiser les fonctions d’attribut utilisateur (UAF) avec vos composants Web Lightning pour les vues Tableau et pour Tableau Pulse afin d’afficher les données spécifiques en fonction des attributs de l’utilisateur qui consulte une visualisation. Les [Fonctions d’attributs utilisateur](https://help.tableau.com/current/pro/desktop/fr-ca/functions_functions_user.htm) offrent une sécurité au niveau des lignes afin que les personnes qui consultent votre visualisation ne voient que les données qui les concernent. Pour plus d’informations sur les UAF, consultez [Tirer le meilleur parti des analyses personnalisées avec les fonctions d’attributs utilisateur](https://www.tableau.com/fr-ca/blog/unlock-power-personalized-analytics-user-attribute-functions).

Conditions préalables

- L’authentification unique (SSO) au moyen de l’authentification par jeton est configurée pour les composants Web Lightning de Tableau. Consultez [Configurer les composants Web Lightning pour Tableau et l’authentification unique (SSO) au moyen de l’authentification par jeton](https://help.tableau.com/current/server/fr-ca/lwc_seamless_auth.htm).
- Tableau est configuré pour capturer les attributs utilisateur dans les flux de travail d’authentification. Consultez [Autoriser la capture des attributs utilisateur](https://help.tableau.com/current/server/fr-ca/lwc_seamless_auth.htm#allow-capture-of-user-attributes).
- Le contenu Tableau à intégrer comprend les [fonctions d’attributs utilisateur](https://help.tableau.com/current/pro/desktop/fr-ca/functions_functions_user.htm). Pour obtenir un exemple d’utilisation des fonctions d’attribut utilisateur dans un classeur Tableau, consultez [S’assurer que l’auteur du contenu inclut les fonctions d’attribut utilisateur](https://help.tableau.com/current/api/embedding_api/fr-ca/docs/embedding_api_user_attributes.html#4-ensure-the-content-author-includes-user-attribute-functions).

## Définitions des revendications d’UAF de Tableau dans Salesforce

Les définitions de revendications d’UAF de Tableau vous permettent d’inclure des revendications pour les attributs utilisateur dans le JWT. Les valeurs de ces attributs peuvent être extraites des objets Compte, Utilisateur, Opportunité ou Cas dans Salesforce. En combinaison avec les fonctions d’attribut utilisateur dans le contenu Tableau, seules les données correspondant aux attributs spécifiés sont affichées.

Par exemple, un tableau de bord Tableau peut être configuré de manière à afficher uniquement les données de vente lorsque la valeur de sa colonne de données \[État/province\] correspond à l’une des valeurs de la revendication du JWT pour l’attribut « État ».

**Syntaxe** : USERATTRIBUTEINCLUDES(« nom\_d’attribut », valeur attendue)

**Exemple** : USERATTRIBUTEINCLUDES(« état », \[État/province\])

La création d’une définition de revendication dans Salesforce peut inclure les informations spécifiques à l’utilisateur concerné dans le JWT. Dans cet exemple, l’attribut « État » peut être renseigné avec des valeurs générées par des comptes dont l’utilisateur actuel est le propriétaire, en extrayant des valeurs du champ État/province de facturation.

**Exemple de définition de revendication**

- Nom de la définition : state\_Account\_BillingState
- Nom de l’attribut : état
- Objet cible : Compte
- Champ Objet cible : État/province de facturation
- Relation objet cible du Viewer : le Viewer actuel est le propriétaire du compte

Dans le cas d’un représentant commercial avec des comptes dans les États de Washington, de l’Oregon et de Californie, le JWT comprendra une revendication pour l’« état » avec les valeurs \[WA, OR, CA\]. Le tableau de bord Tableau afficherait alors uniquement les données avec des valeurs \[État/province\] correspondant à WA, OR ou CA.

## Prise en charge des utilisateurs externes dans Experience Cloud

Les fonctions d’attribut utilisateur (UAF) et le mappage des hôtes sont pris en charge pour **les utilisateurs externes** qui accèdent à Tableau via des sites Experience Cloud. Cela permet d’intégrer dans le JWT les attributs Salesforce associés à l’utilisateur externe connecté, ce qui permet de personnaliser les vues Tableau selon les données de cet utilisateur.

Les utilisateurs externes comprennent les utilisateurs authentifiés d’Experience Cloud, notamment les utilisateurs des communautés des partenaires et des clients. **Les utilisateurs invités ne sont pas pris en charge.**

Pour que ça marche :

- Les utilisateurs externes doivent avoir accès aux enregistrements pertinents utilisés par la fonction d’attribut utilisateur (UAF) et le mappage d’hôtes.
- Les objets suivants doivent être configurés pour autoriser l’accès externe (par exemple, Public en lecture seule) :
    - Jeton de fonction d’attribut utilisateur d’analytique
    - Mappage d’hôtes
- Les revendications UAF doivent être créées et configurées par un utilisateur Salesforce interne disposant d’un accès à la configuration.

Sous réserve d’une configuration de partage adéquate, la fonction d’attribut utilisateur et le mappage d’hôtes fonctionneront de la même manière pour les utilisateurs externes et les utilisateurs internes.

## Créer une définition

Pour créer une définition d’attribut utilisateur, procédez comme suit :

1. Depuis votre application Salesforce, sélectionnez l’icône en forme d’engrenage dans le coin supérieur droit, puis sélectionnez Installation.
2. Dans le volet de navigation de gauche, entrez « Tableau » dans la barre de recherche Recherche rapide.
3. Sélectionnez la page des paramètres Définition des revendications d’UAF de Tableau.
4. Sélectionnez Créer nouveau.
5. Renseignez les valeurs de définition :
    
    1. Nom de la définition : entrez un nom unique. (Exemple : state\_Account\_BillingState)
    2. Nom d’attribut : entrez le nom d’attribut spécifié par la fonction d’attribut utilisateur dans Tableau. (Exemple : état)
    3. Objet cible : sélectionnez l’objet cible d’où vous souhaitez extraire les valeurs. Les composants Web Lightning pour Tableau prennent actuellement en charge les objets Utilisateur et Compte.
    4. Champ Objet cible : sélectionnez le champ de l’objet cible d’où vous souhaitez extraire les valeurs. (Exemple : État/province de facturation)
    5. Relation Objet cible du Viewer : sélectionnez la relation entre le Viewer actuel et l’objet cible. (Exemple : le Viewer actuel est le propriétaire du compte).
6. Sélectionnez Enregistrer. Pour revenir à la page des paramètres Définition des revendications d’UAF de Tableau sans enregistrer, sélectionnez Annuler.

## Ajouter une définition à une page de composant Web Lightning pour Tableau

### Pages d’accueil, d’application et d’enregistrements de Lightning

Pour ajouter une définition :

1. Sélectionnez Sélectionner….
2. Utilisez les flèches pour déplacer les définitions disponibles vers le champ Sélectionné.
3. Sélectionnez OK.
4. Répétez l’opération pour tous les composants Web Lightning de Tableau sur la même page. Pour plus d’informations, consultez [Considérations relatives à plusieurs composants sur une même page](#Consider).

### Pages et barres d’outils Experience Cloud

Entrez une liste de valeurs séparées par des virgules de noms de définitions de revendications d’UAF. Pour copier les noms de définition, dans l’application Salesforce, accédez à la page de configuration Définition de revendications d’UAF de Tableau et sélectionnez Copier.

### Considérations relatives à plusieurs composants sur une même page

Si plusieurs composants Web Lightning pour les vues Tableau ou pour Tableau Pulse sont ajoutés à la même page, chaque composant doit utiliser le même ensemble de noms des définitions de fonctions d’attribut utilisateur (UAF). Un seul des composants s’authentifie auprès de Tableau, et cette session permettra de charger les deux composants. Cela signifie que cette session doit contenir les attributs utilisateur pertinents pour les deux composants, quel que soit le composant effectuant l’authentification.

Par exemple :

- Si vous avez deux composants pour les vues Tableau, l’un nécessitant les attributs utilisateur de la Définition A et l’autre ceux de la Définition B, les deux composants doivent inclure les Définitions A et B à la fois.
- Si un composant pour les vues Tableau nécessite une Définition A, mais le composant Tableau Pulse sur la même page n’a besoin d’aucun attribut utilisateur, les deux composants doivent inclure la Définition A.

## Supprimer une définition

Pour supprimer une définition d’attribut utilisateur, procédez comme suit :

1. Depuis votre application Salesforce, sélectionnez l’icône en forme d’engrenage dans le coin supérieur droit, puis sélectionnez Installation.
2. Dans le volet de navigation de gauche, entrez « Tableau » dans la barre de recherche Recherche rapide.
3. Sélectionnez la page des paramètres Définition des revendications d’UAF de Tableau.
4. Sélectionnez Supprimer pour la définition que vous souhaitez supprimer.

### Pages d’accueil, d’application et d’enregistrements de Lightning

Si vous supprimez une définition déjà ajoutée à un composant Web Lightning pour Tableau, actualisez la page dans générateur d’application Lightning pour mettre à jour les définitions disponibles. Les définitions supprimées sont automatiquement supprimées.

### Pages et barres d’outils Experience Cloud

Les définitions supprimées ne sont pas automatiquement supprimées du champ Composant Web Lightning pour Tableau. Les définitions supprimées dans le champ de composant Noms des définitions de fonctions d’attribut utilisateur (UAF) ne posent pas de problème, mais créent un encombrement inutile qui prête à confusion. Pour supprimer des définitions du champ de composant Composant Web Lightning pour Tableau, sélectionnez le champ Noms des définitions de fonctions d’attribut utilisateur (UAF) et supprimez manuellement tous les noms qui ne sont plus utilisés.