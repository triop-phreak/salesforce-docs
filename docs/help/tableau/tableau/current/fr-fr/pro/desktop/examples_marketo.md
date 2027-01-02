---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e37ed163e8629af99f8ab676f428a89c602d6497037d0d18ae0e3bb8d6d9f34
title: Marketo
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/examples_marketo.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/examples_marketo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 75b497c5808a47432303456b00b88030410737548fe39d12a127197cc7f32492
description: Connect Tableau to Marketo and set up the data source.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Marketo

Cet article décrit comment connecter Tableau à Marketo et configurer la source de données.

**Remarque :** ce connecteur remplace le connecteur Marketo obsolète documenté ci-dessous dans [Marketo (obsolète)](#Marketo_deprecated)

## Avant de commencer

Avant de démarrer, rassemblez les informations de connexion suivantes :

- URL du point de terminaison REST
- ID client
- Secret client

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-fr/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez Marketo. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :
    1. Entrez l’URL du point de terminaison REST.
    2. Entrez l’ID et le secret client OAuth.
    3. Choisissez si vous souhaitez utiliser l’API Extrait en bloc.
    4. Sélectionnez Connexion.
        
        **Remarque** : si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si vous ne parvenez toujours pas à vous connecter, contactez votre administrateur de base de données ou de réseau.
2. Dans le volet Source de données, procédez comme suit :
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
    2. Dans la liste déroulante Base de données, sélectionnez une base de données.
    3. Sous Table, sélectionnez une table ou utilisez le champ de recherche pour rechercher une table par nom.
    4. Faites glisser la table vers l’espace de travail, puis sélectionnez l’onglet de la feuille pour démarrer votre analyse.

Marketo (obsolète)

> [!WARNING]
> 
> **Avertissement :** le connecteur Marketo sera supprimé le 1er juillet 2026. Le connecteur est obsolète depuis la version 2023.1. Vous pouvez utiliser le connecteur jusqu’à ce qu’il soit retiré. Une fois supprimé, le connecteur cesse d’apparaître dans l’interface utilisateur de Tableau et toutes les sources de données utilisant le connecteur ne fonctionnent plus comme prévu.

**Important :** cette rubrique décrit un connecteur obsolète qui sera supprimé dans une prochaine version. La suppression de ce connecteur obsolète entraînera également la suppression de cette documentation.

## Avant de commencer

Avant de démarrer, rassemblez les informations de connexion suivantes :

- Point de terminaison de service personnalisé
- ID client
- Secret client

Pour des informations sur la création d’informations de service personnalisé que Marketo doit vous fournir pour que vous puissiez vous connecter, consultez [Custom Service](http://developers.marketo.com/documentation/rest/custom-service/) (Service personnalisé) sur le site Web de Marketo.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez Marketo. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :
    1. Entrez votre point de terminaison de service personnalisé, votre ID client et votre secret client.
    2. Sélectionnez Connexion.
    3. Sélectionnez Type de filtre : Plage de dates relatives ou Plage de dates fixes, puis sélectionnez ou spécifiez la plage.
    4. Sélectionnez Connexion pour autoriser Marketo à partager vos données avec Tableau Desktop en toute sécurité.  
        
        Si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si la connexion n’aboutit toujours pas, cela signifie que votre ordinateur ne parvient pas à localiser le serveur. Contactez votre administrateur réseau ou Marketo.
2. Dans le volet Source de données, procédez comme suit :
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
    2. Sous Table, sélectionnez une table et faites-la glisser sur le haut de l’espace de travail.
    3. Sélectionnez l’onglet de la feuille pour démarrer votre analyse.  
        
        Après que vous avez sélectionné l’onglet de la feuille, Tableau importe les données en créant un extrait. Notez que Tableau Desktop prend uniquement en charge des extraits pour Marketo. Pour mettre à jour les données, actualisez l’extrait. Pour plus d’informations, consultez [Extraire vos données](https://help.tableau.com/current/pro/desktop/fr-fr/extracting_data.htm).
        
        La création d’extraits peut prendre un certain temps, selon le volume de données concerné.

### L’API en masse récupère les données pour certaines tables

Tableau utilise l’API en masse pour récupérer les données des tables **Toutes les activités**, **Pistes** et **Pistes par liste - <list name>**, réduisant ainsi le nombre d’appels d’API. Pour plus d’informations, consultez la documentation [Extrait en masse](https://developers.marketo.com/rest-api/bulk-extract/) sur le site Web de Marketo.

Vous pouvez utiliser les tables Utilisation quotidienne et Utilisation hebdomadaire de l’API pour surveiller votre utilisation de l’API.

## Utiliser des accélérateurs

Vous pouvez utiliser un accélérateur pour créer rapidement des modèles de tableaux de bord informatifs conçus spécifiquement pour les métriques clés de l’entreprise sur Tableau Desktop et Tableau Cloud. Pour plus d’informations, consultez [Utiliser des accélérateurs pour visualiser rapidement les données](https://help.tableau.com/current/pro/desktop/fr-fr/accelerators.htm).

## Impact sur les performances en cas de sélection de plage de dates

Il est tentant de collecter autant de données que possible lorsque vous effectuez une analyse, par contre récupérer des enregistrements depuis Marketo peut prendre un certain temps. Tableau ne sait pas quelle quantité de données est incluse dans une plage de données particulière jusqu’à ce qu’il récupère les données. Pour cette raison, il est conseillé de limiter votre plage de dates en premier lieu, puis de la développer après avoir évalué les performances.

Pour vous donner un ordre d’idée du temps nécessaire à la récupération de données depuis Marketo, les tests ont été exécutés à l’aide d’une connexion haut débit. Ce tableau vous montre combien de temps il a fallu, dans l’environnement de test, pour récupérer un nombre spécifique d’enregistrements.

<table cellspacing="0" class="TableStyle-Basic-Border" style="width: 100%;border-left-style: solid;border-left-width: 1px;border-right-style: solid;border-right-width: 1px;border-top-style: solid;border-top-width: 1px;border-bottom-style: solid;border-bottom-width: 1px;border-collapse: separate;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nombre d’enregistrements</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Temps nécessaire à la récupération</p></th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>1000</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>4,5 secondes</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>10&nbsp;000</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>45 secondes</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>100&nbsp;000</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>8 minutes</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>1&nbsp;000&nbsp;000</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>75 minutes</p></td></tr></tbody></table>

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-fr/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-fr/design_and_analyze.htm) – Lancez votre analyse de données.