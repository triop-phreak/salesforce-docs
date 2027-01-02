---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0cf67d73be5bd9348209a2038564519a1f3307bb27ee72c2942bd870064fea63
title: Modifier des lieux inconnus ou ambigus
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/maps_editlocation.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/maps_editlocation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2fa3253ce47c1d615eb97b8c8f3126ae588624b4e1b935eef085249ae89e3c68
description: Edit unknown or ambiguous locations that Tableau does not recognize on a map.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Modifier des lieux inconnus ou ambigus

Il arrive parfois que Tableau ne reconnaisse pas un ou plusieurs noms d’emplacements dans vos données. Dans ce cas, ces valeurs sont marquées comme **inconnues** dans l’angle inférieur droit de la vue de carte. Cela peut se produire s’il existe un lieu ou une abréviation que Tableau ne reconnaît pas ou si le lieu est ambigu et peut exister à plusieurs endroits.

Dans ce cas, vous pouvez ajouter des informations supplémentaires à la vue pour définir des lieux, ou modifier les noms de lieux inconnus pour les mapper à des lieux connus.

## Ajouter d’autres champs à la vue

Si votre jeu de données contient des lieux ambigus (par exemple, « Aberdeen », qui peut apparaître dans plusieurs États ou pays), l’ajout d’un autre champ géographique, comme State (État) ou Country (Pays), à la vue définit le lieux pertinent pour ces données. S’il existe une hiérarchie dans le volet Données, Tableau utilise automatiquement les niveaux de hiérarchie appropriés pour résoudre les ambiguïtés géographiques.

## Modifier des lieux dans le menu Valeurs spéciales

Il arrive que vous ayez affaire à des lieux inconnus en raison d’une faute de frappe ou autre problème. Dans ce cas, vous pouvez corriger les lieux inconnus ou ambigus de vos données à l’aide du menu Valeurs spéciales . Pour ce faire : 

1. Dans le coin inférieur droit de la vue, cliquez sur l’indicateur de valeurs spéciales qui répertorie le nombre de lieux inconnus sur votre carte. Le menu Valeurs spéciales s’ouvre.
2. Dans la boîte de dialogue Valeurs spéciales, sélectionnez Modifier les emplacements.
    
    ![Une carte des États-Unis avec des cercles bleus indiquant des points de données, affichant un message sur trois emplacements non identifiés.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/editlocation1.png)

**Remarque :** si l’indicateur des valeurs spéciales n’est pas visible, vous pouvez également sélectionner Carte > Modifier les emplacements

La boîte de dialogue Modifier les emplacements vous permet de clarifier les valeurs non reconnues et ambiguës es lieux dans Tableau.

### Modifier des lieux ambigus

Les emplacements non reconnus et ambigus peuvent être répertoriés dans la boîte de dialogue Modifier les emplacements.

Vous pouvez corriger certains lieux ambigus en spécifiant les champs Pays/région et/ou État/province de chaque ville dans un champ spécifique de vos données, en codant en dur une valeur si vos données ne couvrent qu’un seul État ou pays, ou en indiquant à Tableau les champs auxquels se référer pour ces informations. Cette option se trouve dans la section Rôles géographiques de la boîte de dialogue Modifier les emplacements. Par exemple, si vous avez plusieurs villes qui sont ambiguës, vous pouvez spécifier un État ou une province pour les corriger.

![Volet Modifier les emplacements avec la liste déroulante État/province développée, affichant un champ Modifier de Aucun à De (état ou province).](/tableau/current/fr-ca/public/desktop/fr-ca/Img/editlocation4.png)

S’il existe des lieux ambigus ou inconnus dans les onglets Pays/région ou État/province dans le menu Modifier les emplacements, la fixation de ces premiers emplacements peut résoudre certains lieux ambigus en des rôles géographiques plus petits, tels que les villes.

### Modifier des lieux inconnus

Dans la boîte de dialogue Modifier les emplacements, cliquez sur l’une des cellules Non reconnu pour associer un lieu connu à vos données inconnues. Lorsque vous cliquez sur une cellule non reconnue, une zone de recherche s’affiche. Lorsque vous commencez à saisir du texte dans le champ de recherche, Tableau génère une liste d’emplacement possibles. Sélectionnez un emplacement dans la liste.

![Volet Modifier les emplacements avec des options permettant de définir des rôles géographiques et une liste déroulante avec des options de ville, qui a été développée dans la section Associer les valeurs aux emplacements.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/editlocation2_482x412.png)

Une autre solution consiste à entrer la latitude et la longitude pour cartographier manuellement la valeur sur un emplacement spécifique de la carte. Pour cela, commencez votre saisie dans la cellule non reconnue et sélectionnez Entrer une latitude et une longitude dans le menu déroulant.

![Boîte de dialogue Entrer une latitude et une longitude pour les données géographiques non reconnues.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_editlocation.png)

**Remarque :** Lorsque vous saisissez une latitude et une longitude, utilisez des valeurs au format décimal. Par exemple, la latitude d’Addis Ababa est : 9.033140, et sa longitude : 38.750080.

### Restreindre les emplacements dans la liste

Par défaut, tous les emplacements possibles sont répertoriés dans le menu déroulant. Pour limiter la liste aux emplacements qui ne correspondent pas encore à vos données, sélectionnez l’option Afficher uniquement les emplacements qui ne correspondent pas dans la liste déroulante dans l’angle inférieur gauche de la boîte de dialogue Modifier les emplacements

## Voir également :

[Affecter des rôles géographiques](https://help.tableau.com/current/public/desktop/fr-ca/maps_geographicroles.htm)

[Données de lieux prises en charge par Tableau pour la création de vues de carte](https://help.tableau.com/current/public/desktop/fr-ca/maps_data.htm)