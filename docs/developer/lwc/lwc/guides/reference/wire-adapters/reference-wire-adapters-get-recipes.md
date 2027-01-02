---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d24008cedbe2482e6bfb51dfcdc4446558ddcb2a00933b92b374fa76f9f86b3
title: getRecipes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-recipes.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-recipes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fbfcdbd21d20c08406b8af92763c366d9b8dee9854270214ae8546fc580c31a
products:
  - Salesforce Platform
---
# `getRecipes`

Retrieves a collection of data prep recipes.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getRecipes } from "lightning/analyticsWaveApi";

export default class GetRecipes extends LightningElement {
  @wire(getRecipes, {
    format: "R3",
    licenseType: "Sonic",
  })
  onGetRecipes({ data, error }) {
    if (error) {
      console.log("getRecipes ERROR:", error);
    } else if (data) {
      console.log("getRecipes RESPONSE:", data.recipes);
    }
  }
}
```

## Data Prep Recipe API Resource

```html
GET /wave/recipes
```

`getRecipes` uses this [Data Prep Recipe API resource](https://developer.salesforce.com/docs/atlas.en-us.salesforce_recipes_api.meta/salesforce_recipes_api/sforce_recipes_api_resources_recipes.htm).

## Parameters

These parameters are optional.

| Parameter Name        | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `folderId`            | String   | Filters the collection to include only recipes associated with the specified folder ID.                                                                                                                                                                                                                                                                                                                                                                 |
| `format`              | String   | Filters the collection to include only recipes of the specified format. <ul><li>`R2` (Data Prep Classic)</li><li>`R3` (Data Prep)</li></ul>                                                                                                                                                                                                                                                                                                             |
| `lastModifiedAfter`   | Date     | Filters the collection to include only recipes with a last modified date after the given value.                                                                                                                                                                                                                                                                                                                                                         |
| `lastModifiedBefore`  | Date     | Filters the collection to include only recipes with a last modified date before the given value.                                                                                                                                                                                                                                                                                                                                                        |
| `licenseType`         | String   | The response includes assets with this license type. The default is `EinsteinAnalytics`. <ul><li>`Cdp` (Data Cloud)</li><li>`DataPipelinesQuery` (Data Pipelines Query)</li><li>`EinsteinAnalytics` (CRM Analytics)</li><li>`IntelligentApps` (Intelligent Apps)</li><li>`MulesoftDataPath` (Mulesoft Data Path)</li><li>`Sonic` (Salesforce Data Pipelines)</li></ul>                                                                                  |
| `nextScheduledAfter`  | Date     | Filters the collection to include only recipes with a scheduled run after the given value.                                                                                                                                                                                                                                                                                                                                                              |
| `nextScheduledBefore` | Date     | Filters the collection to include only recipes with a scheduled run before the given value.                                                                                                                                                                                                                                                                                                                                                             |
| `page`                | String   | Generated token that indicates the view of recipes to be returned.                                                                                                                                                                                                                                                                                                                                                                                      |
| `pageSize`            | Int      | Number of items to be returned in a single page. Minimum is 1, maximum is 200, and the default is 25.                                                                                                                                                                                                                                                                                                                                                   |
| `q`                   | String   | Search terms. Individual terms are separated by spaces.                                                                                                                                                                                                                                                                                                                                                                                                 |
| `sort`                | String   | Sort order to apply to the collection results. <ul><li>`App`</li><li>`CreatedBy`</li><li>`CreatedById`</li><li>`CreatedDate`</li><li>`FolderName`</li><li>`LastModified`</li><li>`LastModifiedBy`</li><li>`LastModifiedById`</li><li>`Location`</li><li>`Mru` (Most Recently Used, last viewed date)</li><li>`Name`</li><li>`Outcome`</li><li>`Owner`</li><li>`RefreshDate`</li><li>`RunDate`</li><li>`Status`</li><li>`Title`</li><li>`Type`</li></ul> |
| `status`              | String[] | Filters the collection to include only recipes with the specified statuses. <ul><li>`Cancelled`</li><li>`Failure`</li><li>`New` (Never run or has no recent run)</li><li>`Queued`</li><li>`Running`</li><li>`Success`</li><li>`Warning`</li></ul>                                                                                                                                                                                                       |

## Returns

- `data`—[Recipe Collection](https://developer.salesforce.com/docs/atlas.en-us.salesforce_recipes_api.meta/salesforce_recipes_api/sforce_recipes_api_responses_recipe_collection.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
