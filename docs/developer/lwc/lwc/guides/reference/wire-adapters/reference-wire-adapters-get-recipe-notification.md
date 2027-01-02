---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: afa169727bbb103f84e6c54123db1af758695af395cef1eff3c12f13651e31de
title: getRecipeNotification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-recipe-notification.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-recipe-notification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c79a48e6ce4a2135af81d999cdfe634c529965c4e5be329bab2d1f1ad6c46030
products:
  - Salesforce Platform
---
# `getRecipeNotification`

Retrieves the notification settings for a specific data prep recipe by ID.

## Syntax

```javascript
import { LightningElement, api, wire } from "lwc";
import { getRecipeNotification } from "lightning/analyticsWaveApi";

export default class GetRecipeNotification extends LightningElement {
  @api recipeId; // or fetch the ID
  @wire(getRecipeNotification, {
    id: "$recipeId",
  })
  onGetRecipeNotification({ data, error }) {
    if (error) {
      console.log(`getRecipeNotification(${recipeId}) ERROR:`, error);
    } else if (data) {
      console.log(`getRecipeNotfication(${recipeId}) RESPONSE:`, data);
    }
  }
}
```

## Data Prep Recipe API Resource

```html
GET /wave/recipes/${id}/notification
```

`getRecipeNotification` uses this [Data Prep Recipe API resource](https://developer.salesforce.com/docs/atlas.en-us.salesforce_recipes_api.meta/salesforce_recipes_api/sforce_recipes_api_resources_recipes_id_notification.htm).

## Parameters

| Parameter Name | Type   | Description           | Required?                                  |
| -------------- | ------ | --------------------- | ------------------------------------------ |
| `id`           | String | The ID of the recipe. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- `data`—[Recipe Nofication](https://developer.salesforce.com/docs/atlas.en-us.salesforce_recipes_api.meta/salesforce_recipes_api/sforce_recipes_api_responses_recipe_notification.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
