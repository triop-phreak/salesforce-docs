---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8df0ea1b5fe1f4447223a17d16256170abc7f735a00cd4970a7713ad2aa8b5dc
title: Utiliser les fonctions d’attributs utilisateur (UAF) avec les composants Web Lightning Tableau
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/lwc_uaf.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/lwc_uaf.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5cbce39d4843c65523bbcfcb48da2b9b50ce9b7e252a687c282ba7cd99e506ae
description: Use User Attribute Functions (UAF) with Tableau Lightning web components for row-level security.
---
[Passer au contenu principal](#main-content)

# Utiliser les fonctions d’attributs utilisateur (UAF) avec les composants Web Lightning Tableau

Les fonctions d’attribut utilisateur (UAF) avec vos composants Web Lightning (LWC) pour les vues Tableau et Pulse sont utiles pour faire apparaître des données spécifiques en fonction des attributs de l’utilisateur qui consulte une visualisation. Les [fonctions d’attributs utilisateur](https://help.tableau.com/current/pro/desktop/fr-fr/functions_functions_user.htm) fournissent une sécurité au niveau des lignes afin que les observateurs de votre visualisation ne voient que les données pertinentes pour eux. Pour plus d’informations sur les UAF, consultez [Déverrouiller la puissance de l’analytique personnalisée avec les fonctions d’attributs utilisateur](https://www.tableau.com/fr-fr/blog/unlock-power-personalized-analytics-user-attribute-functions).

Conditions préalables

- L’authentification unique (SSO) avec authentification par jeton est configurée pour les composants Web Lightning Tableau. Consultez [Configurer les composants Web Lightning Tableau et l’authentification unique (SSO) avec l’authentification par jeton](https://help.tableau.com/current/server/fr-fr/lwc_seamless_auth.htm).
- Tableau est configuré pour capturer les attributs utilisateur dans les workflows d’authentification. Consultez [Autoriser la capture des attributs utilisateur](https://help.tableau.com/current/server/fr-fr/lwc_seamless_auth.htm#allow-capture-of-user-attributes).
- Le contenu Tableau à intégrer comprend les [fonctions d’attributs utilisateur](https://help.tableau.com/current/pro/desktop/fr-fr/functions_functions_user.htm). Pour un exemple d’utilisation des fonctions d’attribut utilisateur dans un classeur Tableau, consultez [S’assurer que l’auteur du contenu inclut les fonctions d’attribut utilisateur](https://help.tableau.com/current/api/embedding_api/fr-fr/docs/embedding_api_user_attributes.html#4-ensure-the-content-author-includes-user-attribute-functions).

## Définitions de revendications Tableau UAF dans Salesforce

Les définitions de revendication Tableau UAF vous permettent d’inclure des revendications pour les attributs utilisateur dans le jeton Web JSON. Les valeurs de ces attributs peuvent être extraites des objets Compte, Utilisateur, Opportunité ou Cas dans Salesforce. En cas d’utilisation conjointe avec les fonctions d’attribut utilisateur dans le contenu Tableau, seules les données correspondant aux attributs spécifiés sont affichées.

Par exemple, un tableau de bord Tableau peut être configuré pour afficher uniquement les données de vente lorsque la valeur de sa colonne de données \[État/Province\] correspond à l’une des valeurs de la revendication JWT pour l’attribut « état ».

**Syntaxe** : USERATTRIBUTEINCLUDES(’nom\_attribut’, valeur attendue)

**Exemple** : USERATTRIBUTEINCLUDES(’état’, \[État/Province\])

La création d’une définition de revendication dans Salesforce peut inclure les informations appropriées spécifiques à l’utilisateur dans le jeton JWT. Dans cet exemple, l’attribut « état » peut être renseigné avec des valeurs provenant de comptes où l’utilisateur actuel est le propriétaire du compte en extrayant des valeurs du champ État/Province de facturation.

**Exemple de définition de revendication**

- Nom de la définition : state\_Account\_BillingState
- Nom de l’attribut : état
- Objet cible : Compte
- Champ d’objet cible : État/province de facturation
- Relation entre Objet cible et Viewer : le Viewer actuel est le propriétaire du compte

Dans le cas d’un représentant commercial qui possède des comptes à Washington, Oregon et en Californie, le jeton JWT inclura une revendication pour « état » avec les valeurs \[WA, OR, CA\]. Le tableau de bord Tableau afficherait alors uniquement les données comportant des valeurs \[État/Province\] qui correspondent à WA, OR ou CA.

## Prise en charge des utilisateurs externes dans Experience Cloud

Les fonctions d’attribut utilisateur (UAF) et le mappage d’hôte sont pris en charge pour les **utilisateurs externes** accédant à Tableau par le biais des sites Experience Cloud. Cela permet d’inclure les attributs Salesforce associés à l’utilisateur externe connecté dans le jeton JWT, lequel pourra obtenir des vues Tableau personnalisées basées sur ses données.

Les utilisateurs externes incluent les utilisateurs Experience Cloud authentifiés, tels que les utilisateurs de la communauté des partenaires et des clients. **Les utilisateurs invités ne sont pas pris en charge.**

Pour assurer un bon fonctionnement :

- Les utilisateurs externes doivent avoir accès aux enregistrements pertinents utilisés par l’UAF et le mappage d’hôte.
- Les objets suivants doivent être configurés pour autoriser l’accès externe (par exemple, Public en lecture seule) :
    - Jeton de fonction d’attribut utilisateur d’analytique
    - Mappage d’hôte
- Les revendications UAF doivent être créées et configurées par un utilisateur Salesforce interne disposant d’un accès au programme d’installation.

Avec la configuration de partage appropriée en place, le mappage UAF et d’hôte fonctionnera de la même manière pour les utilisateurs externes que pour les utilisateurs internes.

## Créer une définition

Pour créer une définition d’attribut utilisateur, procédez comme suit :

1. Depuis votre application Salesforce, sélectionnez la roue dentée dans le coin supérieur droit, puis sélectionnez Installation.
2. Dans le volet de navigation de gauche, entrez « Tableau » dans la barre de recherche Recherche rapide.
3. Sélectionnez la page de paramètres Définition de revendications Tableau UAF.
4. Sélectionnez Créer nouveau.
5. Renseignez les valeurs de définition :
    
    1. Nom de la définition : entrez un nom unique. (Exemple : state\_Account\_BillingState)
    2. Nom d’attribut : saisissez le nom d’attribut spécifié par la fonction d’attribut utilisateur dans Tableau. (Exemple : état)
    3. Objet cible : sélectionnez l’objet cible depuis lequel vous souhaitez extraire les valeurs. Les composants LWC Tableau prennent actuellement en charge les objets Utilisateurs et Comptes.
    4. Champ d’objet cible : sélectionnez le champ de l’objet cible depuis lequel vous souhaitez extraire les valeurs. (Exemple : État/province de facturation)
    5. Relation entre Objet cible et Viewer : sélectionnez la relation entre le Viewer actuel et l’objet cible. (Exemple : le Viewer actuel est le propriétaire du compte).
6. Sélectionnez Enregistrer. Sinon, si vous souhaitez revenir à la page des paramètres de définition de revendications Tableau UAF sans enregistrer, sélectionnez Annuler.

## Ajouter une définition à une page de composant Web Lightning Tableau

### Pages d’accueil, d’application et d’enregistrements Lightning

Pour ajouter une définition :

1. Sélectionnez Sélectionner….
2. Utilisez les flèches pour déplacer les définitions disponibles vers le champ Sélectionné.
3. Sélectionnez OK.
4. Répétez l’opération pour tous les composants Web Tableau Lightning sur la même page. Pour plus d’informations, consultez [Considérations relatives à plusieurs composants sur la même page](#Consider).

### Pages Experience Cloud et barre d’utilitaires

Saisissez une liste séparée par des virgules de noms de définitions de revendication UAF. Pour copier les noms des définitions, depuis l’application Salesforce, accédez à la page de configuration Définition des revendications Tableau UAF et sélectionnez Copier.

### Considérations relatives à plusieurs composants sur la même page

Si plusieurs composants Web Lightning pour les vues ou Tableau Pulse sont ajoutés à la même page, chaque composant doit avoir le même ensemble de noms de définition UAF. Un seul des composants s’authentifie auprès de Tableau et cette session sera utilisée pour charger les deux composants. Cela signifie que les informations d’attribut utilisateur pertinentes pour les deux composants doivent être présentes dans cette session, quel que soit le composant effectuant l’authentification.

Par exemple :

- Si vous avez deux composants pour des vues Tableau et que l’un a besoin d’informations sur les attributs utilisateur de la définition A et l’autre d’informations sur les attributs utilisateur de la définition B, les deux composants doivent inclure les définitions A et B.
- Si un composant pour les vues Tableau a besoin de la définition A, mais que le composant Tableau Pulse sur la même page n’a pas besoin d’informations d’attribut utilisateur, les deux composants doivent inclure la définition A.

## Supprimer une définition

Pour supprimer une définition d’attribut utilisateur, procédez comme suit :

1. Depuis votre application Salesforce, sélectionnez la roue dentée dans le coin supérieur droit, puis sélectionnez Installation.
2. Dans le volet de navigation de gauche, entrez « Tableau » dans la barre de recherche Recherche rapide.
3. Sélectionnez la page de paramètres Définition de revendications Tableau UAF.
4. Sélectionnez Supprimer pour la vue personnalisée que vous souhaitez supprimer.

### Pages d’accueil, d’application et d’enregistrements Lightning

Si vous supprimez une définition déjà ajoutée à un composant Web Lightning Tableau, actualisez la page dans Lightning App Builder afin de mettre à jour les définitions disponibles. Les définitions supprimées sont automatiquement supprimées.

### Pages Experience Cloud et barre d’utilitaires

Les définitions supprimées ne sont pas automatiquement supprimées du champ du composant Web Lightning Tableau. Les définitions supprimées du champ du composant Noms de définitions UAF ne poseront pas de problèmes, mais créeront un encombrement inutile et source de confusion. Pour supprimer des définitions du champ de composant Web Lightning Tableau, sélectionnez le champ des noms de définitions UAF et supprimez manuellement tous les noms qui ne sont plus utilisés.