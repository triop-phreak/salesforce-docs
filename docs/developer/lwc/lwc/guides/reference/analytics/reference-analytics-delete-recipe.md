---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eeb22390d33f0c29b8b6a6edc212f4c849caefeeab99ff8ad37b93b3617b13bc
title: deleteRecipe
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/analytics/reference-analytics-delete-recipe.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-analytics-delete-recipe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf4b58981d9fb826f78a57a49d5e21d1f74fd2cfb0757ee75df8e8924f0dffb0
products:
  - Salesforce Platform
---
# `deleteRecipe`

Deletes a specific data prep recipe by ID.

## Syntax

```javascript
import { deleteRecipe } from 'lightning/analyticsWaveApi';
deleteRecipe({ id: string }): Promise<void>
```

## Data Prep Recipe API Resource

```html
DELETE /wave/recipes/${id}
```

`deleteRecipe` uses this [Data Prep Recipe API resource](https://developer.salesforce.com/docs/atlas.en-us.salesforce_recipes_api.meta/salesforce_recipes_api/sforce_recipes_api_resources_recipes_id.htm).

## Parameters

| Parameter Name | Type   | Description                     | Required?                                  |
| -------------- | ------ | ------------------------------- | ------------------------------------------ |
| `id`           | String | The ID of the data prep recipe. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

The return type is `void`.

## Usage

There are several ways to use `deleteRecipe`. For example, you can display a list of recipes and enable delete on each recipe on the list.

This example adds a delete button to a page with recipes. Deleting a recipe displays a toast message using the `lightning/platformShowToastEvent` module.

```javascript
import { LightningElement, api } from "lwc";
import { deleteRecipe } from "lightning/analyticsWaveApi";
import { ShowToastEvent } from "lightning/platformShowToastEvent";

export default class DeleteRecipe extends LightningElement {
  @api id; // or fetch the ID

  delete(event) {
    deleteRecipe({ id: this.id })
      .then(() => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Success",
            message: "Recipe Deleted",
            variant: "success",
          }),
        );
      })
      .catch((error) => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Error deleting recipe",
            message: error.body.message,
            variant: "error",
          }),
        );
      });
  }
}
```

This button calls the `deleteRecipe()` method.


```html
<template>
  <lightning-button
    label="Delete"
    icon-name="utility:delete"
    icon-position="right"
    onclick={delete}
  >
  </lightning-button>
</template>
```
