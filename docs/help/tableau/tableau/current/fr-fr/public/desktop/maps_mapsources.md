---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 38746e48402628e404fae020b08efb24e7f2b13d240fded127cac17284c920f0
title: Sélectionner des cartes d’arrière-plan
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/maps_mapsources.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/maps_mapsources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e06e6d6c30eb8450d1a3a33a711bff8a825fbaa7d14302297ea63367f5be6ef
description: Select and change the background map for your map views in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Sélectionner des cartes d’arrière-plan

Tableau est fourni avec un ensemble de cartes d’arrière-plan que vous pouvez utiliser pour créer des cartes.

Par défaut, les cartes Tableau apparaissent avec une couche d’arrière-plan claire fournie par les cartes Mapbox.

Les huit cartes d’arrière-plan fournies avec Tableau sont décrites dans cette table.

| Carte d’arrière-plan | Description |
| --- | --- |
| Clair | Une carte subtile qui met l’accent sur les repères tout en apportant un contexte géographique. Toutes les zones sans données apparaissent en blanc ou en gris clair. |
| Normal | Une carte à usage général similaire à la carte claire. Les zones terrestres sans données apparaissent en blanc ou en gris clair, et les étendues d’eau apparaissent en bleu clair. |
| Foncé | Une carte subtile qui met l’accent sur les repères tout en apportant un contexte géographique. L’inverse de la carte claire. Les zones sans données apparaissent en noir ou en gris foncé. |
| Rues | Une carte à usage général qui comprend les principaux réseaux routiers et de transport en commun. |
| Extérieur | Une carte à usage général qui comprend le terrain et les caractéristiques naturelles, y compris les plans d’eau et les parcs. |
| Satellite | Une carte stylisée avec des images satellite mondiales. |
| Hors ligne | Une carte que vous pouvez utiliser même si vous n’êtes pas connecté à Internet. Cette carte d’arrière-plan stocke les images qui constituent la carte dans un cache sur votre ordinateur afin d’améliorer les performances et de permettre un accès hors ligne. Pour plus d’informations, consultez la section consacrée aux cartes hors ligne. |
| Aucune | Une visualisation qui affiche des données entre la latitude et la longitude sur un type de visualisation autre qu’une carte. |

## Pour modifier l’arrière-plan de votre carte :

Dans Tableau, sélectionnez Carte \> Cartes d’arrière-plan puis sélectionnez la carte d’arrière-plan que vous souhaitez utiliser.

## Modifier votre carte d’arrière-plan par défaut dans Tableau Desktop (fonctionnalité obsolète)

> [!WARNING]
> 
> **Remarque :** la modification de votre carte d’arrière-plan par défaut est une fonctionnalité héritée qui fonctionne uniquement avec les cartes WMS sur Tableau Desktop. Nous ne recommandons pas d’utiliser cette fonctionnalité.

Vous pouvez choisir de définir votre carte d’arrière-plan par défaut sur un service de carte Web (WMS) ou une carte hors ligne. Pour en savoir plus sur l’utilisation d’une carte WMS, consultez [Utiliser les serveurs Web Map Services (WMS)](https://help.tableau.com/current/pro/desktop/fr-fr/maps_mapsources_wms.htm).

Pour spécifier une carte d’arrière-plan par défaut :

1. Dans Tableau Desktop, sélectionnez Carte > Cartes d’arrière-plan > Ajouter une carte WMP… ou Hors ligne.
2. Sélectionnez Carte > Cartes d’arrière-plan > Définir par défaut pour définir le style de carte d’arrière-plan sélectionnée comme style par défaut.

La carte d’arrière-plan est automatiquement enregistrée comme fichier .tms (Tableau Map source, ou source de carte Tableau) et placée dans le dossier Mapsources de Mon dossier.

Tableau. Elle est désormais la carte d’arrière-plan par défaut pour toutes les nouvelles feuilles de calcul.

## Utiliser la carte d’arrière-plan hors ligne

Vous pouvez créer et inspecter les données d’une vue Carte hors ligne à l’aide de la carte d’arrière-plan hors ligne fournie avec Tableau Desktop.

**Pour utiliser la carte d’arrière-plan hors ligne :**

- Dans Tableau, sélectionnez Carte > Cartes d’arrière-plan > Hors ligne.

**Remarque** : la carte d’arrière-plan hors ligne utilise les images de carte stockées sur votre machine. Vous pouvez retrouver ces images dans l’emplacement suivant :

- Sur Windows : `C:\Program Files\Tableau\<Tableau Version>\Local\Maps`
- Sur Mac : `//Applications/<Tableau Version>.app/Contents/install/local/maps`

Plusieurs actions, cependant, nécessitent que Tableau récupère une image de carte qui n’est peut-être pas stockée. Si l’image de la nouvelle carte n’est pas stockée sur votre machine, vous ne pourrez pas charger la carte tant que vous ne vous reconnecterez pas à la carte en ligne fournie avec Tableau.

Il se peut que vous deviez vous reconnecter à la carte en ligne pour effectuer l’une des opérations suivantes :

- Activation ou désactivation des couches - Si vous décidez d’activer une couche non stockée dans le cache, Tableau doit se connecter pour récupérer les informations nécessaires.
- Zoom avant ou arrière - Le zoom avant ou arrière sur une carte nécessite différentes images de carte. Si les images du niveau de zoom spécifié n’existent pas dans le cache, Tableau doit récupérer les cartes mises à jour.
- Panoramique - Le panoramique nécessite parfois de nouvelles images de carte. Si vous travaillez hors ligne et que vous ne possédez pas les images de carte et les légendes nécessaires dans le cache, les nouvelles images et légendes ne sont pas chargées.

**Pour se reconnecter à la carte Tableau :**

- Dans Tableau Desktop, sélectionnez Carte > Cartes d’arrière-plan > Tableau.

Remarque : si vous mettez une carte en mode hors ligne et que vous publiez ensuite le classeur, le classeur publié utilisera toujours les cartes stockées hors ligne, avec toutes les fonctionnalités et les limitations des cartes hors ligne mentionnées ci-dessus.