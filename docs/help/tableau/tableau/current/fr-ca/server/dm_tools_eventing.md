---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b1c29a32edc3fc2e6aa06b88bc5d4a6ace7e1089deed48a831be20e08fe0475
title: Obtenir l’état Eventing
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/dm_tools_eventing.md
canonical_url: https://help.tableau.com/current/server/fr-ca/dm_tools_eventing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e4ba59ebbf018b81a67af00560780c1316b82a525b9f3ce602477a15f662b23d
description: Use the Eventing API to gauge Tableau Catalog (Metadata API) indexing performance.
---
[Passer au contenu principal](#main-content)

# Obtenir l’état Eventing

Une fois que vous avez activé Tableau Catalog (ou l’API de métadonnées Tableau) dans votre environnement Tableau Server, vous pouvez utiliser Eventing API pour évaluer les performances de l’indexation.

Les étapes décrites ci-dessous doivent être effectuées par un administrateur de serveur.

## Étape 1 : S’authentifier à l’aide de l’API REST

Pour accéder à Eventing API, vous devez d’abord vous authentifier sur Tableau Server et obtenir un jeton. Vous pouvez le faire à l’aide de l’API REST de Tableau. Pour plus d’informations, consultez [Connexion et déconnexion (Authentification)](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_auth.htm) dans l’aide de l’API REST.

Sinon, vous pouvez vous connecter à Tableau Server à l’aide de vos identifiants d’administrateur.

## Étape 2 : Émettre une demande GET

Émettez la demande GET suivante ou collez l’URL dans votre navigateur :

http://my\_tableau\_server/api/metadata/v1/control/eventing/status

### Valeurs d’état de la réponse

Les valeurs suivantes sont retournées par Eventing API.

- `contentType` est le type de contenu qui a été le plus récemment indexé.
- `queueSize` est le nombre d’éléments dans la file d’attente d’indexation. Plus la taille de la file d’attente est grande, plus l’affichage des éléments dans l’API Catalog ou l’API de métadonnées demande de temps. Si la taille de la file d’attente augmente au fil du temps, vous devrez peut-être ajuster la capacité du gestionnaire de processus en arrière-plan de manière à prendre en charge les conteneurs non interactifs et le processus d’indexation. Pour plus d’informations, consultez [Mémoire pour les conteneurs de microservice non interactifs](https://help.tableau.com/current/server/fr-ca/dm_catalog_enable.htm#Memory).
- `checkpointCreatedTime` est la dernière indexation enregistrée, en heure UTC, d’un élément. Eventing API recherche le dernier élément indexé toutes les cinq minutes.

### Exemple de réponse

La demande retourne le texte JSON. Pour afficher le texte JSON dans un format plus lisible, vous pouvez utiliser une visionneuse JSON ou un module complémentaire de navigateur.

{        

   "contentType": "PublishedDatasource",

   "queueSize": 312,

   "checkpointCreatedTime": "2020-07-29T23:50:25.763Z"

}