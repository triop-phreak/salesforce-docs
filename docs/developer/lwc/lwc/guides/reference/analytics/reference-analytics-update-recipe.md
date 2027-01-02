---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6021aba9433cb00f183e2d317a577c035ac66c814dc3e12f78935978aec6cd2f
title: updateRecipe
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/analytics/reference-analytics-update-recipe.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-analytics-update-recipe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 100b849dbcd2829cda76aa5160699d9f6f21ec1e49ab27549119854f5b5b6925
products:
  - Salesforce Platform
---
# `updateRecipe`

Updates a specific data prep recipe by ID.

## Syntax

```javascript
import { updateRecipe } from 'lightning/analyticsWaveApi';
updateRecipe({ id: string, recipeObject: RecipeInput }): Promise<Recipe>
```

## Data Prep Recipe API Resource

```html
PATCH /wave/recipes/${id}
```

`updateRecipe` uses this [Data Prep Recipe API resource](https://developer.salesforce.com/docs/atlas.en-us.salesforce_recipes_api.meta/salesforce_recipes_api/sforce_recipes_api_resources_recipes_id.htm).

## Parameters

| Parameter Name | Type   | Description                                                                                                                                                                                             | Required?                                  |
| -------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `id`           | String | The ID of the recipe.                                                                                                                                                                                   | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `recipeObject` | Object | The recipe to update. Use a [Recipe Input](https://developer.salesforce.com/docs/atlas.en-us.salesforce_recipes_api.meta/salesforce_recipes_api/sforce_recipes_api_requests_recipe_input.htm) resource. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- A Promise object that resolves with the [Recipe](https://developer.salesforce.com/docs/atlas.en-us.salesforce_recipes_api.meta/salesforce_recipes_api/sforce_recipes_api_responses_recipe.htm) response.

## Usage

Use `updateRecipe` to allow users to change licenses, labels, and more. This example adds an update button to a page with recipes. The page must contain form elements for the information required to update the recipe. Updating a recipe displays a toast message using the `lightning/platformShowToastEvent` module.

```javascript
import { LightningElement, api } from "lwc";
import { updateRecipe } from "lightning/analyticsWaveApi";
import { ShowToastEvent } from "lightning/platformShowToastEvent";

export default class UpdateRecipe extends LightningElement {
  @api rId; // or fetch the ID of the recipe
  recipeObj = {
    label: "Updated recipe",
    licenseAttributes: { type: "Sonic" },
  };

  update(event) {
    updateRecipe({ id: this.rId, recipeObject: this.recipeObj })
      .then(() => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Success",
            message: "Recipe updated",
            variant: "success",
          }),
        );
      })
      .catch((error) => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Error updating recipe",
            message: error.body.message,
            variant: "error",
          }),
        );
      });
  }
}
```

This button calls the `updateRecipe()` method.


```html
<template>
  <lightning-button
    label="Update Recipe"
    icon-name="utility:play"
    icon-position="right"
    onclick={update}
  ></lightning-button>
</template>
```
