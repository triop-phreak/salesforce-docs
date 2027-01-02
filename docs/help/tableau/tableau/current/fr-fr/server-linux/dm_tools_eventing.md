---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ea31c7d21187cf163171f334a6f8c94915ae9b4d2175d71a48d71a20aab64551
title: Obtenir l’état Eventing
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/dm_tools_eventing.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/dm_tools_eventing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab89d0d857c4d1389c4d1d6a75445af968bf8b75d42e4d176dcbedde888341dd
description: Use the Eventing API to gauge Tableau Catalog (Metadata API) indexing performance.
---
[Passer au contenu principal](#main-content)

# Obtenir l’état Eventing

Une fois que vous avez activé Tableau Catalog (ou l’API Metadata de Tableau) dans votre environnement Tableau Server, vous pouvez utiliser l’API Eventing pour évaluer les performances de l’indexation.

Les étapes décrites ci-dessous doivent être effectuées par un administrateur de serveur.

## Étape 1 : S’authentifier à l’aide de l’API REST

Pour accéder à l’API Eventing, vous devez d’abord vous authentifier sur Tableau Server et obtenir un jeton. Vous pouvez le faire à l’aide de l’API REST de Tableau. Pour plus d’informations, voir [Connexion et déconnexion (Authentification)](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_auth.htm) dans l’aide de l’API REST.

Sinon, vous pouvez vous connecter à Tableau Online à l’aide de vos identifiants d’administrateur.

## Étape 2 : Émettre une demande GET

Émettez la demande GET suivante ou collez l’URL dans votre navigateur :

http://my\_tableau\_server/api/metadata/v1/control/eventing/status

### Valeurs d’état de la réponse

Les valeurs suivantes sont retournées par l’API Eventing.

- `contentType` est le type de contenu qui a été le plus récemment indexé.
- `queueSize` est le nombre d’éléments dans la file d’attente d’indexation. Plus la taille de la file d’attente est grande, plus l’affichage des éléments dans l’API Catalog ou Metadata demande de temps. Si la taille de la file d’attente augmente au fil du temps, vous devrez peut-être ajuster la capacité du backgrounder de manière à prendre en charge les conteneurs non interactifs et le processus d’indexation. Pour plus d’informations, consultez [Mémoire pour les conteneurs de microservices non interactifs](https://help.tableau.com/current/server-linux/fr-fr/dm_catalog_enable.htm#Memory).
- `checkpointCreatedTime` est la dernière indexation enregistrée, en heure UTC, d’un élément. L’API Eventing recherche le dernier élément indexé toutes les cinq minutes.

### Exemple de réponse

La demande retourne le texte JSON. Pour afficher le texte JSON dans un format plus lisible, vous pouvez utiliser une visionneuse JSON ou un module complémentaire de navigateur.

{        

   "contentType": "PublishedDatasource",

   "queueSize": 312,

   "checkpointCreatedTime": "2020-07-29T23:50:25.763Z"

}