---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70bad95650bb208922ee6fa47487b236cbd47c0e05c46c282bf62ec715be4b62
title: Manage, Schedule, and Run Recipes with REST APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/data-prep-recipe/guides/api-recipes/examples/sforce-build-manage-recipes.md
canonical_url: https://developer.salesforce.com/docs/platform/data-prep-recipe/guide/sforce-build-manage-recipes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 873fce0e5b116ccc8e196c32691224f4418cb9504b8eff80503a18618c18559e
products:
  - CRM Analytics
---

# Manage, Schedule, and Run Recipes with REST APIs

Use the Salesforce Connect REST API to work with and automate recipes. Discover your existing recipes, revert recipe versions, and schedule and run recipes.

## Describe and Discover Recipes

Retrieve all your recipes with the GET `wave/recipes` endpoint. You can filter the recipes collection returned by:

- `format`— specifies current Data Prep recipes: (`R3`) or Data Prep Classic recipes (`R2`).

  ```nolang
  /wave/recipes?format=R2
  ```

- `licenseType`— specifies the license type: `EinsteinAnalytics`, `Sonic`, `MulesoftDataPath`, or `Cdp`.

  ```nolang
  /wave/recipes?licenseType=EinsteinAnalytics
  ```

- `pageSize`— the number of items to be returned in the collection for pagination. The minimum is 1, maximum is 200, and default is 25.

  ```nolang
  /wave/recipes?pageSize=50
  ```

- `q`— Use search terms to find recipes by name or label. Individual terms are separated by spaces. A wildcard is automatically appended to the last token in the query string.

  ```nolang
  /wave/recipes?q=My Recipe
  ```

- `sort`— The type of sort order to be applied to the returned collection. Valid values are `App`, `CreatedBy`, `CreatedDate`, `LastModified`, `LastModifiedBy`, `Mru`, `Name`, and `Type`.

  ```nolang
  /wave/recipes?sort=Name
  ```

**tip:** The Lightning Web Component wire adapter, [`lightning/analyticsWaveApi getRecipes()`](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/reference_wire_adapters_get_recipes) provides the same functionality inside Lightning Experience.

Describe an existing recipe by specifying the `recipeId` (starts with 05vB) and the format of the recipe: `R3` or `R2`.

```nolang
/wave/recipes/05vB0000000xxxxxxx?format=R3
```

**important:** Recipes created in v48 or higher can only be `R3` and can’t be converted to `R2`.

The GET request returns a `Recipe` response, which contains the recipe definition (nodes and UI metadata), schedule attributes, and validation details. It also contains the `targetDataflowId`, used to run the recipe. For example, GET `/wave/recipes/05vB0000000xxxxxxx?format=R3` returns this `Recipe` JSON response:

```nolang
{
    ...
    "format" : "R3",
    "id" : "05vB0000000xxxxxxx",
    "label" : "MyTestRecipe",
    "name" : "MyTestRecipe",
    ...
    "recipeDefinition" : {
        ...
    },
    "scheduleAttributes" : {
        ...
    },
    "targetDataflowId" : "02KB000000xxxxxxxx",
    ...
    "validationDetails" : [ ]
}
```

Use the `Recipe` JSON response to work with the recipe as detailed.

**tip:** The Lightning Web Component wire adapter, [`lightning/analyticsWaveApi getRecipe()`](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/reference_wire_adapters_get_recipe) provides the same functionality inside Lightning Experience.

## Inspect Recipe Nodes

The `Recipe Definition` contains the recipe name, the recipe API version, the UI metadata for recipe display (used by Data Manager), and a Map of `Recipe Node` objects.

Here’s a closer look at the Map of `Recipe Node` objects in the `Recipe Definition` object from the `Recipe` JSON response. The example response is a simple recipe that loads data created from the Opportunities sObject, filters the data by Closed Won, and saves the results to a new dataset named **Opptys Closed Won**.

```nolang
{
    ...
    "recipeDefinition": {
        "nodes" : {
            "LOAD_DATASET0" :  {
                "action" : "load",
                "parameters": {
                    "dataset" : {
                        "label" : "Opportunities",
                        "name" : "opportunity",
                        "type" : "analyticsDataset"
                    },
                    "fields" : ["AccountId", "Amount", "OpenClosedWonLost", ...]
                },
                "sources" : []
            },
            "FILTER0" : {
                "action" : "filter",
                "parameters" : {
                    "filterExpressions" : [ {
                        "field" : "OpenClosedWonLost",
                        "operands" : [ "Closed Won" ],
                        "operator" : "EQUAL",
                        "type" : "TEXT"
                    } ]
                },
                "sources": [ "LOAD_DATASET0" ]
            },
            "OUTPUT0" : {
                "action" : "save",
                "parameters": {
                    "dataset" : {
                        "folderName" : "SharedApp",
                        "label" : "Opptys Closed Won",
                        "name" : "OpptysClosedWon",
                        "type" : "analyticsDataset"
                    },
                    "fields" : []
                },
                "sources" : [ "FILTER0" ]
            }
        },
        "ui" : { ... },
        "version" : "52.0"
    },
    ...
}
```

Each node entry in the map has a string name and `Recipe Node`. The `Recipe Node` contains the node action, parameters, and sources. Each node type has different parameters based on the action. For more information on each node type, see the Recipe Node reference.

**important:** The `label` attribute of the `dataset` attribute for the `save` action is the display name of the dataset users can explore in Analytics Studio.


## Delete a Recipe

To delete a recipe, use the DELETE `/wave/recipes/<recipeId>` endpoint. This action deletes the recipe and any associated dataflow jobs. No request body is required and the response is a success or error message.

**tip:** The Lightning Web Component wire adapter, [`lightning/analyticsWaveApi deleteRecipe()`](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/reference_analytics_delete_recipe) provides the same functionality inside Lightning Experience.

## Work with Recipe Histories

Each time a user updates and saves a recipe, a version history is created, tracking the changes to the recipe over time. To see all of the histories for a recipe, use the GET `/wave/recipes/<recipeId>/histories` endpoint.

To revert a current recipe to a previous version, get the id of the history you want to revert to and use the PUT `/wave/recipes/<recipeId>` endpoint with the `Asset Review History Input` request.

```nolang
{
    "historyId" : "0RmB0000000xxxxxxx",
    "historyLabel" : "Reverting to version x"
}
```

For more information on asset version histories, see [Backup and Restore Previous Versions of CRM Analytics Assets with History API.](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_asset_history.htm)

## Schedule a Recipe

While the `scheduleAttributes` are part of the `Recipe`, to update a schedule, the `/wave/asset/<assetId>/schedule` endpoint must be used.

To see the current schedule, use GET `/wave/asset/<assetId>/schedule`, where `<assetId>` is the recipe id. The request returns a `Schedule` response.

To create or update the schedule, use PUT `/wave/asset/<assetId>/schedule`. See [Schedule Dataflows, Recipes, and Data Syncs](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_run_schedule_sync_data.htm#schedule_data_assets) for example `Schedule Input` requests.

To delete a schedule, use DELETE `/wave/asset/<assetId>/schedule.`

## Run a Recipe

To run a recipe, with or without a schedule, use the `/wave/dataflowjobs` POST endpoint.

The POST takes a `dataflowId` and a `command` to start the dataflow job. For a recipe, the `dataflowId` is the `targetDataflowId` from the `Recipe`. For recipes, the `targetDataflowId` starts with 02KB.

After retrieving the `targetDataflowId` from the GET `/wave/recipes/05vB0000000xxxxxxx?format=R3` response, use it in the POST `/wave/dataflowjobs` JSON request body.

```nolang

{
    "dataflowId": "02KB000000xxxxxxxx",
    "command": "start"
}
```

To stop a running recipe dataflow job, use the `/wave/dataflowjobs/<dataflowjobId>` PATCH endpoint with the `command` to stop.

```nolang
{
    "command": "stop"
}
```

## Recipe Notifications

Recipe notifications alert users when jobs are long running or fail. All recipes are created with a default notification level of `warnings`. To see the notification level for a recipe, use the GET `/wave/recipes/<recipeId>/notification` endpoint. To update the notification level or the long running alert timing, use the PUT `/wave/recipes/<recipeId>/notification` endpoint with a `Recipe Notification Input` request.

```nolang
{
    "notificationLevel" : "Always",
    "longRunningAlertInMins" : 90
}
```
