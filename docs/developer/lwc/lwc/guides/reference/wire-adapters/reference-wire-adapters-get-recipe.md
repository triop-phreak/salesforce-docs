---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 900e136632f43541ef3293754777727f7f3fedebeba94450f383e1e54f5c0eb0
title: getRecipe
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-recipe.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-recipe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ea2a44d46da4d753de00608a19fc2e87f265ee1ec2f12d22fafb16dd174ee17
products:
  - Salesforce Platform
---
# `getRecipe`

Retrieves a specific data prep recipe by ID.

## Syntax

```javascript
import { LightningElement, api, wire } from "lwc";
import { getRecipe } from "lightning/analyticsWaveApi";

export default class GetRecipe extends LightningElement {
  @api recipeId; // or fetch the ID
  @wire(getRecipe, {
    id: "$recipeId",
    format: "R3",
  })
  onGetRecipe({ data, error }) {
    if (error) {
      console.log(`getRecipe(${recipeId}) ERROR:`, error);
    } else if (data) {
      console.log(`getRecipe(${recipeId}) RESPONSE:`, data);
    }
  }
}
```

## Data Prep Recipe API Resource

```html
GET /wave/recipes/${id}
```

`getRecipe` uses this [Data Prep Recipe API resource](https://developer.salesforce.com/docs/atlas.en-us.salesforce_recipes_api.meta/salesforce_recipes_api/sforce_recipes_api_resources_recipes_id.htm).

## Parameters

| Parameter Name | Type   | Description                                                                                                                          | Required?                                  |
| -------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------ |
| `id`           | String | The ID of the recipe.                                                                                                                | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `format`       | String | Specifies the format of the returned recipe: <ul><li>`R2` (Data Prep Classic)</li><li>`R3` (Data Prep)</li></ul>The default is `R3`. |                                            |

## Returns

- `data`—[Recipe](https://developer.salesforce.com/docs/atlas.en-us.salesforce_recipes_api.meta/salesforce_recipes_api/sforce_recipes_api_responses_recipe.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
