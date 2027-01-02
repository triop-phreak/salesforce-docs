---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 24019dff1a3fca2b444802547a1a851d9e150840c282533ac22ffdb6232e7a7a
title: Créer des territoires sur une carte
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/maps_custom_territories.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/maps_custom_territories.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 03367adb8afca23e5158047847fa7185ee73c6be6fa23071db6ff63ad6e1317e
description: Create custom territories on a map by grouping locations or geographic fields.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer des territoires sur une carte

Lorsque vous analysez des données sur une vue de carte, vous souhaiterez peut-être regrouper des emplacements _existants_ pour créer des territoires ou des zones géographiques personnalisés, par exemple des territoires de vente pour votre organisation.

Dans Tableau, vous pouvez créer des territoires de plusieurs façons :

- [Option 1 : Sélectionner et regrouper des emplacements sur une carte](#OnMap)
- [Option 2 : Créer un territoire à partir d’un champ géographique](#group)
- [Option 3 : Géocoder un champ de territoire en utilisant un autre champ géographique](#table)

## Option 1 : Sélectionner et regrouper des emplacements sur une carte

Si vous avez créé une vue de carte, vous pouvez sélectionner et regrouper des emplacements (repères) sur une carte pour créer vos territoires.

Par exemple, la vue de carte suivante affiche les ventes totales par code postal pour une entreprise commercialisant des produits en Australie.

![Carte de l’Australie montrant les ventes totales par code postal d’une entreprise réalisant des ventes dans tout le pays.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_custom_territories1.png)

Votre première réflexion sera sous doute : Il y a beaucoup de codes postaux! En fait, il y a un repère dans cette vue de carte pour tout code postal à 4 chiffres uniques, et chacun de ces repères a une agrégation pour les sommes de ventes. Si vous recherchez des informations de vente pour chaque code postal unique en Australie, alors cette vue est pour vous.

Cependant, parfois vous ne souhaiterez peut-être pas analyser chaque emplacement individuel dans votre vue de carte. Vous souhaiterez peut-être plutôt vos propres zones, régions ou territoires personnalisés à analyser en tant qu’un tout. Par exemple, peut-être que votre organisation divise l’Australie en cinq territoires de vente différents et vous souhaitez analyser les ventes totales pour chacun d’eux.

Dans ce cas, étant donné que vous avez déjà créé une vue de carte, vous pouvez sélectionner directement des emplacements sur une carte et les regrouper pour créer vos propres territoires. Suivez les étapes suivantes pour savoir comment procéder.

### Étape 1 : Sélectionner des emplacements sur la carte à regrouper en un territoire

Sur la vue de carte, sélectionnez les emplacements (repères) que vous souhaitez regrouper dans votre propre territoire. Pour des informations sur la sélection des repères, consultez [Sélectionner des repères](https://help.tableau.com/current/public/desktop/fr-ca/inspectdata_pan_zoom.htm#Select).

### Étape 2 : Créer le premier groupe (votre premier territoire)

Lorsque vous sélectionnez des repères dans la vue, ou pointez sur une sélection, une infobulle apparaît. Sur cette infobulle, cliquez sur l’icône Groupe, puis sélectionnez le niveau de détail selon lequel vous souhaitez regrouper les emplacements.

![Carte de l’Australie avec l’option de niveau de détail Code postal ou Pays sélectionnée dans l’infobulle.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_custom_territories3.png)

Un nouveau champ de groupe est ajouté au volet Données avec un icône de groupe à côté. Pour modifier les emplacements au sein du groupe à tout moment, cliquez avec le bouton droit de la souris sur le champ de groupe dans le volet Données et sélectionnez Modifier le groupe.

![Section Dimensions du volet Données avec une dimension de groupe Code postal et pays.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_custom_territories4.png)

Le nouveau champ est également ajouté à Couleur sur la fiche Repères.

![Section couleur de la fiche Repères avec une dimension Code postal et pays.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_custom_territories5.png)

Remarquez que les repères sélectionnés sont désormais de la même couleur.

### Étape 3 : Continuer le regroupement de données pour ajouter des territoires

Répétez les étapes 1 et 2 pour créer des territoires supplémentaires. Chaque territoire est ajouté en tant qu’un groupe avec le champ de groupe que vous avez créé à l’étape 2. Vous pouvez créer autant de territoires que vous le souhaitez.

### Étape 4 : Ajouter le champ de groupe à la vue

Dans le volet Données, faites glisser le nouveau champ de groupe sur Détails dans la fiche Repères. Puis, pour que chaque territoire apparaisse en tant qu’un repère unique, vous devez également supprimer le(s) champ(s) géographique(s) associé(s) de la vue.

Par exemple, si vous regroupez les codes postaux au niveau du **Code postal, Pays**, vous devez supprimer les champs **Code postal** et **Pays** de la vue.

Dans l’image ci-dessous, vous remarquerez que les champs **Code postal** et **Pays** ne sont plus sur **Détails** dans la fiche **Repères** parce qu’ils ont été remplacés par le champ **Code postal et pays (champ)**.

Dans cet exemple, il existe cinq groupes dans le champ Code postal & Pays (groupe), par conséquent, cinq territoires apparaissent sur la carte. Les agrégations, telles que SOMME (Ventes), sont calculées au niveau du territoire, plutôt que séparément pour chaque emplacement dans le territoire.

Vous pouvez désormais voir la SOMME (Ventes) pour chaque territoire par couleur. Le territoire 5 a le plus de ventes.

![Les champs Code postal et Pays du groupe apparaissent dans six territoires sur une carte de l’Australie.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_custom_territories6.png)

## Option 2 : Créer un territoire à partir d’un champ géographique

Vous pouvez également créer des territoires personnalisés en créant des groupes dans le volet Données.

1. Dans le volet Données, cliquez avec le bouton droit sur le champ géographique (tel que Ville ou État) et sélectionnez Créer \> Groupe.
2. Dans la boîte de dialogue Créer un groupe, sélectionnez les emplacements à ajouter dans le premier territoire et cliquez sur Groupe. Chaque groupe que vous créez représente un territoire.
3. Répétez l’étape 2 jusqu’à ce que vous ayez créé tous vos territoires, puis cliquez sur OK.
    
    Le nouveau champ de groupe est ajouté au volet Données.
4. Dans le volet Données, faites glisser le nouveau champ de groupe sur Détails dans la fiche Repères.
    
    Vous pouvez également faire glisser le champ vers Couleur ou Étiquette sur la fiche Repères pour vous aider à différencier chaque territoire.

### Modifier les emplacements dans vos groupes de territoires

Pour modifier des emplacements dans vos groupes de territoires à tout moment, cliquez avec le bouton droit de la souris sur le champ de groupe dans le volet Données et sélectionnez Modifier le groupe.

## Option 3 : Géocoder un champ de territoire en utilisant un autre champ géographique

Si votre source de données ne contient pas un champ de territoire personnalisé, vous pouvez le géocoder rapidement pour en faire une carte dans Tableau en utilisant un champ géographique existant dans votre source de données.

Par exemple, la source de données suivante contient un champ de territoire personnalisé pour les zones géographiques appelé **Zone geographique**. Il contient les valeurs **North**, **Central** et **South**.

Si vous ameniez ce champ dans Tableau par lui-même, Tableau ne pourrait pas le reconnaître comme donnée géographique.

Cette source de données contient toutefois également trois champs géographiques que Tableau _sait_ reconnaître : **Country**, **Region** et **City**.

Chaque ligne dans cette source de données contient une valeur pour le pays, la région, la ville et une zone géographique. Une valeur est ainsi attribuée à chaque emplacement à partir du champ de territoire personnalisé.

![Table dans Tableau avec les champs Pays, Zone géographique, Ville et un champ de territoire personnalisé par géocodage.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_custom_territories10.png)

Le champ Zone géographique étant inclus dans le classeur avec d’autres champs géographiques contenant les emplacements reconnus par Tableau, vous pouvez le géocoder au niveau de détail de l’un de ces champs.

Suivez les étapes ci-dessous pour géocoder un champ de territoire en utilisant un autre champ géographique :

### Étape 1 : Affecter un rôle géographique à un champ de territoire

Dans la page Source de données, cliquez sur l’icône de type de données pour le champ de territoire personnalisé et sélectionnez Rôle géographique > Créer à partir de, puis sélectionnez un niveau de détail pour agréger le champ.

![Icône de type de données en surbrillance au-dessus d’une table de données.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_custom_territories9.png)

Les options qui s’affichent sont basées sur les champs géographiques disponibles dans votre source de données. Choisissez le niveau d’agrégation souhaité dans la vue. Si vous n’êtes pas sûr de son impact sur votre vue, essayez différents niveaux de détail. Vous pourrez toujours annuler et réessayer.

Une fois que vous avez affecté un rôle géographique au champ de territoire, il est ajouté à sa place respective dans la hiérarchie des emplacements. Vous pouvez le voir dans le volet Données lorsque vous accédez à n’importe quelle feuille de calcul.

![Section Lieu du volet Données affichant la hiérarchie des lieux des dimensions géographiques.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_custom_territories8.png)

**Remarque :** vous pouvez également cliquer sur l’icône de type de données à côté du champ dans le volet Données pour géocoder un champ de territoire à l’aide de la procédure ci-dessus.

### Étape 2 : Ajouter le champ de territoire à la vue

Créez une vue de carte et ajoutez le champ de territoire que vous venez de géocoder à la fiche Repères. Vous pouvez le placer sur Détails, Couleur, Étiquette ou Infobulle. Notez que les champs dans Détails déterminent le niveau d’agrégation dans la vue.

Le champ de territoire personnalisé fonctionne comme vos autres champs géographiques.

Dans l’exemple ci-dessous, le champ de territoire personnalisé (Zone geographique) est sur Détails et Couleur dans la fiche Repères. Le profit moyen s’affiche pour chaque territoire (étant donné que le niveau de détail le plus bas est le champ de territoire.)

Si vous ajoutez un autre champ géographique à Détails sur la fiche Repères, par exemple le champ de pays (Pays), l’agrégation se met à jour de manière à afficher l’information pour ce niveau de détail.

![Une vue avec le champ territoire ajouté.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_custom_territories7.png)

### Fusionner les données de territoire personnalisé

Si votre source de données ne contient pas de champ de territoire, vous pouvez combiner un champ de territoire avec un autre champ géographique existant dans votre source de données. Pour plus d’informations, consultez [Fusionner des données géographiques](https://help.tableau.com/current/public/desktop/fr-ca/maps_customgeocode_ex_datablend.htm). Après avoir combiné votre champ de territoire personnalisé avec un autre champ, suivez la procédure décrite à l’[Étape 1 : Affecter un rôle géographique au champ de territoire personnalisé](#step1) pour géocoder votre champ de territoire.