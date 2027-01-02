---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 933e32bf503ac9313ce7c19d4dddf98b220e64c21dcc61883785f55d15a7a7f8
title: Lieux de carte non reconnus
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/custom_geocoding.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/custom_geocoding.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4010cde3dc71dfbf2af5f5ffe1ed3206d5294d706270fa622e43c26897b67f30
description: Geocode locations Tableau doesn't recognize by importing custom latitude and longitude data.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Géocoder les lieux que Tableau ne reconnaît pas et les tracer sur une carte

Si Tableau ne peut pas mapper certains lieux, par exemple des adresses de rue, vous pouvez géocoder ces lieux de manière personnalisée. Le géocodage personnalisé signifie que vous attribuez des coordonnées de latitude et de longitude à vos lieux pour que Tableau puisse les tracer avec précision. Il vous permet aussi de créer des rôles géographiques personnalisés que vous utilisez lors de la création de vues de cartes dans Tableau.

Par exemple, si vos données contiennent des données correspondant au pays, à l’État/la province et à l’adresse postale, Tableau Desktop géocode vos données aux niveaux du pays et de l’État/la province, mais ne reconnaît pas les données d’adresse postale. Dans ce cas, vous pouvez créer un rôle géographique personnalisé pour les données relatives à la rue afin de pouvoir les tracer sur une vue de carte dans Tableau.

Procédez comme suit pour apprendre à personnaliser le géocodage de vos données.

**Avant de commencer :** Le géocodage personnalisé de vos données peut être une tâche ardue. Nous vous recommandons de consulter la rubrique [Affecter des rôles géographiques](https://help.tableau.com/current/public/desktop/fr-ca/maps_geographicroles.htm) pour en savoir plus sur les rôles géographiques et les types de données reconnus par Tableau avant de vous lancer.

## Étape 1 : Créer un fichier CSV avec vos données d’emplacement

La première étape de géocodage personnalisé de vos données consiste à créer un fichier CSV à importer dans Tableau. Le contenu du fichier de géocodage personnalisé diffère selon que vous [étendez une hiérarchie géographique existante](#ExtendRole), [ajoutez un nouveau rôle géographique](#AddRole) ou [ajoutez une nouvelle hiérarchie](#AddHierarchy) dans Tableau.

Cependant, les conditions suivantes s’appliquent à tous les fichiers de géocodage personnalisé :

- Le fichier .csv doit contenir les colonnes de latitude et de longitude.
- Les valeurs de latitude et de longitude que vous ajoutez doivent être des nombres réels. Cela signifie que vous devez inclure au moins une décimale lorsque vous spécifiez ces valeurs.

#### Étendre un rôle existant

Dans Tableau, les rôles géographiques intégrés contiennent des hiérarchies qui peuvent être étendues pour inclure des emplacements correspondant à vos données. Par exemple, il est possible que la hiérarchie existante Pays > État/province ne contienne pas toutes les régions de vos données. Vous pouvez étendre le niveau pour qu’il contienne les États ou provinces manquants.

Le fichier d’importation de ce type de géocodage doit contenir chaque niveau de la hiérarchie au-dessus du niveau que vous étendez. Par exemple, si vous étendez (ajoutez des données) le rôle géographique État/province, la hiérarchie État/province comprend une colonne pour Pays, État/province ainsi que Latitude et Longitude.

![Une table fournissant les coordonnées de latitude et de longitude pour l’Angleterre, l’Écosse, le Pays de Galles et l’Irlande du Nord.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/extending_1.0.png)

Dans le fichier d’importation, les noms des colonnes permettent de définir les rôles géographiques. Cela signifie que lorsque vous souhaitez étendre le géocodage existant, les noms des colonnes doivent correspondre aux rôles géographiques de la hiérarchie que vous étendez. Cela permet d’assurer que les nouveaux emplacements sont ajoutés aux rôles et hiérarchies appropriés.

Pour plus d’information sur l’organisation des hiérarchies dans votre fichier d’importation, consultez le tableau suivant.

<table style="margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Hiérarchie intégrée</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">Colonnes à inclure dans le fichier .csv (séquentiellement de gauche à droite)</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pays (Nom)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Pays (Nom)</p><p>Latitude</p><p>Longitude</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pays (Nom), État/province</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Pays (Nom)</p><p>État/province</p><p>Latitude</p><p>Longitude</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pays (Nom), État/province, Ville</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Pays (Nom)</p><p>État/province</p><p>Ville</p><p>Latitude</p><p>Longitude</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pays (Nom), État/province, Comté</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Pays (Nom)</p><p>État/province</p><p>Comté</p><p>Latitude</p><p>Longitude</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pays (nom), Code postal</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Pays (Nom)</p><p>Code postal</p><p>Latitude</p><p>Longitude</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pays (Nom), Code de zone</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Pays (Nom)</p><p>Code de zone</p><p>Latitude</p><p>Longitude</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Pays (Nom), CBSA</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Pays (Nom)</p><p>CBSA</p><p>Latitude</p><p>Longitude</p></td></tr></tbody></table>

En plus de la colonne Pays (Nom), vous pouvez éventuellement ajouter les colonnes suivantes : Code pays à 2 lettres (ISO 3166-1), Code pays à 3 lettres (ISO 3166-1) et Pays (FIPS 10). Si vous incluez ces colonnes, elles doivent être situées à droite de la colonne Pays (Nom) et peuvent apparaître dans n’importe quel ordre.

**Remarque :** Le niveau de hiérarchie le plus élevé correspond au niveau des pays. Celui-ci ne peut pas être étendu pour inclure des niveaux plus élevés comme les continents, etc.

#### Ajouter de nouveaux rôles

Pour ajouter de nouveaux rôles géographiques à la hiérarchie géographique existante dans le format Tableau, mettez en forme votre fichier d’importation de façon à inclure les nouveaux rôles avec leurs rôles parents.

Lors de l’ajout de nouveaux rôles à une hiérarchie existante, le fichier d’importation de ces rôles doit contenir les colonnes de chaque niveau de la hiérarchie existante. Pour plus d’information sur les colonnes à inclure dans chaque hiérarchie géographique, reportez-vous à [Hiérarchies intégrées](#BuiltIn) dans la section Étendre un rôle existant.

Vous trouverez ci-après un exemple de fichier d’importation contenant les emplacements d’impacts avec cratère en Amérique du Nord. L’importation du fichier ci-après permet d’ajouter le rôle géographique Nom du cratère à la hiérarchie existante Pays (Nom), État. Notez que le nom de colonne de chaque pays correspond au rôle géographique Pays (Nom) existant.

![Une table répertoriant les noms de 10 cratères, l’État américain ou la province canadienne dans laquelle ils se trouvent, les coordonnées de latitude et de longitude et le pays.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/add_new_roles.png)

Après avoir créé votre fichier d’importation, enregistrez-le en tant que fichier délimité par des virgules (.csv) (format Windows Comma Separated sur système Mac) dans un dossier de votre ordinateur.

## Étape 2 : Importer des fichiers de géocodage personnalisé dans Tableau Desktop

Après avoir créé un fichier .csv avec un géocodage personnalisé, vous pouvez importer ce fichier dans Tableau.

1. Ouvrez Tableau Desktop et accédez à une feuille de calcul nouvelle ou existante.
2. Sélectionnez Carte > Géocodage \> Importer un géocodage personnalisé.
3. Dans la boîte de dialogue Importer un géocodage personnalisé, cliquez sur le bouton à droite du champ texte pour accéder au dossier contenant votre fichier d’importation. Tous les fichiers du dossier seront importés dans Tableau.

![Boîte de dialogue Importer un géocodage personnalisé avec une option pour importer les fichiers depuis l’ordinateur.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_geocoding6.png)

5. Cliquez sur Importer.

Les données de géocodage personnalisé sont importées dans le classeur et les nouveaux rôles géographiques sont disponibles.

#### Où Tableau stocke-t-il mes données de géocodage personnalisé?

Lors de l’ouverture d’un classeur complet, vous pouvez importer le géocodage personnalisé dans votre propre référentiel Tableau. Pour importer un géocodage personnalisé, il est nécessaire que votre référentiel Tableau réside sur votre lecteur de disque dur local. Le géocodage personnalisé est alors disponible pour tous les classeurs.

Enregistrez les fichiers de géocodage personnalisé dans un dossier séparé sur votre ordinateur local. Si vous disposez de plusieurs ensembles de fichiers de géocodage personnalisé, enregistrez chacun d’eux avec leurs noms de dossier correspondants.

Pour supprimer le géocodage personnalisé stocké dans votre référentiel Tableau, cliquez sur Carte \> Géocodage \> Supprimer un géocodage personnalisé. Cela ne supprime pas le géocodage d’un classeur complet, mais le supprime simplement du dossier de données locales de Mon référentiel Tableau.

#### Qu’advient-il de mes données de géocodage personnalisé lorsque j’enregistre mon classeur?

Lors de l’enregistrement de votre classeur en tant que classeur complet, les données de géocodage personnalisé sont intégrées au classeur. Lors de l’ouverture d’un classeur complet, vous pouvez importer le géocodage personnalisé dans votre propre référentiel Tableau.

**Remarque :** L’importation d’un nouveau fichier de géocodage personnalisé va remplacer les rôles géographiques personnalisés précédemment importés dans Tableau.

## Étape 3 : Affecter des rôles géographiques à vos champs

Une fois que vous avez importé les données de géocodage personnalisé dans le classeur, les rôles géographiques personnalisés deviennent disponibles. L’étape suivante consiste à affecter ces rôles géographiques à des champs dans votre source de données.

Par exemple, si vous avez décidé d’ajouter un nouveau rôle géographique qui indique les coordonnées de latitude et de longitude des impacts avec cratère en Amérique du Nord, vous pouvez affecter ce rôle géographique à un champ de votre source de données afin qu’il répertorie les noms de cratères. De cette façon, lorsque vous créez une vue de carte, les impacts avec cratère sont tracés aux emplacements corrects dans la vue de carte.

Pour affecter un rôle géographique personnalisé à un champ, dans le volet Données, cliquez sur l’icône du type de données en regard du champ et sélectionnez **Rôle géographique**. Sélectionnez ensuite un rôle géographique personnalisé dans la liste.

![Une table avec deux menus contextuels; le premier est intitulé « Rôle géographique » avec l’option « Aucun » sélectionnée, et le second est intitulé « Nom du cratère » avec des options telles que « Aucun », « Aéroport » et « Indicatif régional (É.-U.) ».](/tableau/current/fr-ca/public/desktop/fr-ca/Img/add_new_roles2.png)

Vous êtes maintenant prêt à lancer la création d’une vue de carte contenant vos rôles géographiques personnalisés. Pour plus d’informations sur la création d’une vue de carte, consultez [Concepts de cartographie dans Tableau](https://help.tableau.com/current/public/desktop/fr-ca/maps_build.htm).

## Voir également

[Fusion des données ou Géocodage personnalisé](https://help.tableau.com/current/public/desktop/fr-ca/maps_customgeocode_datablend.htm)

[Fusionner des données géographiques](https://help.tableau.com/current/public/desktop/fr-ca/maps_customgeocode_ex_datablend.htm)