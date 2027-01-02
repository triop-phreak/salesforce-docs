---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2bdbab210b25d79abd70501dadca281b55c0a73c2d455cca3750eceb4347164d
title: Fusion des données ou Géocodage personnalisé
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/maps_customgeocode_datablend.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/maps_customgeocode_datablend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 760263dfe9272999104fc4fcd7f62c3729aa18512376e5d3c4cbfb56d860954e
description: Compare data blending and custom geocoding for plotting your own locations on a map.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Fusion des données ou Géocodage personnalisé

Si vos données contiennent des emplacements géographiques qui ne sont pas géocodés automatiquement dans Tableau, deux solutions s’offrent à vous pour les tracer sur une vue de carte : la fusion des données et le géocodage personnalisé. La fusion des données et le géocodage personnalisé permettent de tracer vos propres emplacements sur une carte. La fusion des données est plus facile à configurer et vous pouvez exploiter les données de n’importe quelle source. Le géocodage personnalisé vous permet d’ajouter des rôles existants et de créer des hiérarchies. Le géocodage personnalisé est plus facile à utiliser lorsqu’il est configuré et importé.

Cette rubrique explique la différence entre la fusion d’informations géographiques avec une autre source de données et l’importation de données de géocodage personnalisé dans Tableau.

L’exemple suivant montre une comparaison rapide entre la fusion des données et le géocodage personnalisé.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>Fonctionnalité</b></td><td class="BodyE-Column1-Body1"><b>Fusion des données</b></td><td class="BodyD-Column1-Body1"><b>Géocodage personnalisé</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Tracer vos propres emplacements sur une vue de carte</td><td class="BodyE-Column1-Body2">Oui</td><td class="BodyD-Column1-Body2">Oui</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Utiliser n’importe quelles données</td><td class="BodyE-Column1-Body1">Oui</td><td class="BodyD-Column1-Body1">Non, fichiers texte uniquement</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Ajouter de nouveaux rôles géographiques</td><td class="BodyE-Column1-Body2">Non</td><td class="BodyD-Column1-Body2">Oui</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Ajouter à un rôle géographique existant</td><td class="BodyE-Column1-Body1">Non</td><td class="BodyD-Column1-Body1">Oui</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Créer des hiérarchies géographiques</td><td class="BodyE-Column1-Body2">Non</td><td class="BodyD-Column1-Body2">Oui</td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1">Peut être réutilisé pour d’autres classeurs</td><td class="BodyB-Column1-Body1">Non</td><td class="BodyA-Column1-Body1">Oui</td></tr></tbody></table>

## Fusion des données

La fusion des données est la méthode la plus simple pour tracer vos données sur une vue de carte. La fusion des données fonctionne très bien si vous ajoutez un seul niveau d’informations géographiques avec une latitude et une longitude. Vous pouvez utiliser n’importe quelle source de données, contrairement au géocodage personnalisé qui n’autorise que les fichiers texte. Vous pouvez partager la source de données géographiques avec d’autres classeurs dans Tableau Server. Vous pouvez également accélérer le traitement de vos cartes, en créant un extrait ne contenant que vos données de géocodage.

La procédure globale ci-dessous concerne la fusion de données géographiques. Pour un exemple plus détaillé, consultez [Fusionner des données géographiques](https://help.tableau.com/current/public/desktop/fr-fr/maps_customgeocode_ex_datablend.htm).

### Pour fusionner des données géographiques

1. Créez une source de données qui définit vos données géographiques.
2. Dans Tableau Desktop, connectez-vous aux données d’origine à cartographier, puis à la source de données qui définit vos données géographiques.
3. Fusionnez ces deux sources de données. Pour plus d’informations, consultez [Combiner vos données](https://help.tableau.com/current/public/desktop/fr-fr/multiple_connections.htm).
4. Tracez les données sur une vue de carte.

## Géocodage personnalisé

Le géocodage personnalisé est une solution plus souple pour tracer vos données sur une carte. Le géocodage personnalisé est disponible pour tous les classeurs d’un ordinateur, lorsque les données de géocodage personnalisé sont importées. Les données de géocodage personnalisé sont copiées dans un classeur complet (.twbx) ou publié qui utilise un rôle géographique personnalisé. Ceci va augmenter la taille des classeurs d’environ 40 Mo.

Si vous mettez à niveau Tableau Desktop, il se peut que vous deviez actualiser votre géocodage personnalisé pour bénéficier des éventuels correctifs apportés aux données de géocodage dans Tableau.

Dans le géocodage personnalisé, vous pouvez utiliser des colonnes supplémentaires pour définir des emplacements géographiques plus étendus. Par exemple, si vous créez un ensemble de secteurs de recensement aux États-Unis, il se peut que vous deviez spécifier le comté de chacun d’eux. Vous pouvez inclure d’autres colonnes pour définir des emplacements géographiques plus importants dans le fichier d’importation.

Vous pouvez également utiliser plusieurs fichiers pour plusieurs rôles géographiques ayant une relation de correspondance, c’est-à-dire partageant des données géographiques de niveau supérieur, tel que Pays ou État/province. Après l’importation des données de géocodage personnalisé s’affichent d’autres rôles géographiques que vous pouvez affecter à vos données géographiques.

Enfin, le géocodage personnalisé vous permet d’ajouter des lieux supplémentaires à un rôle géographique, comme l’ajout de nouvelles villes au rôle de ville. Il vous permet également de définir une hiérarchie de rôles géographiques qui complète les hiérarchies intégrées (par exemple, des secteurs de recensement dans des comtés) ou définit une nouvelle hiérarchie (par exemple, des sous-territoires de territoires).

Pour plus d’informations sur le géocodage personnalisé, consultez [Géocoder les lieux que Tableau ne reconnaît pas et les tracer sur une carte](https://help.tableau.com/current/public/desktop/fr-fr/custom_geocoding.htm).

## Voir également

[Affecter des rôles géographiques](https://help.tableau.com/current/public/desktop/fr-fr/maps_geographicroles.htm)