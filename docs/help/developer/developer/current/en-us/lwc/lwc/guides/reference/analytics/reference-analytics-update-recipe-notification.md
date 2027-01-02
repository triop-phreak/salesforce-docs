---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5eefdb8ea5220f1321152f30bb978e1b8e114b83483247722a472435a5bbc39d
title: updateRecipeNotification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/analytics/reference-analytics-update-recipe-notification.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-analytics-update-recipe-notification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7676dddfa0dd90e0ccaaf359c0c990a9f5f2f4932b2cc73c72c3bd2d92bb3e59
products:
  - Salesforce Platform
---
# `updateRecipeNotification`

Updates the notification settings for a specific data prep recipe by ID.

## Syntax

```javascript
import { updateRecipeNotification } from 'lightning/analyticsWaveApi';
updateRecipeNotification({ id: string, recipeNotification: RecipeNotificationInput }): Promise<RecipeNotification>
```

## Data Prep Recipe API Resource

```html
PUT /wave/recipes/${id}/notification
```

`updateRecipeNotification` uses this [Data Prep Recipe API resource](https://developer.salesforce.com/docs/atlas.en-us.salesforce_recipes_api.meta/salesforce_recipes_api/sforce_recipes_api_resources_recipes_id_notification.htm).

## Parameters

| Parameter Name       | Type   | Description                                                                                                                                                                                                                                    | Required?                                  |
| -------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `id`                 | String | The ID of the recipe.                                                                                                                                                                                                                          | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `recipeNotification` | Object | The recipe notification to update. Use a [Recipe Notification Input](https://developer.salesforce.com/docs/atlas.en-us.salesforce_recipes_api.meta/salesforce_recipes_api/sforce_recipes_api_requests_recipe_notification_input.htm) resource. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- A Promise object that resolves with the [Recipe Notification](https://developer.salesforce.com/docs/atlas.en-us.salesforce_recipes_api.meta/salesforce_recipes_api/sforce_recipes_api_responses_recipe_notification.htm) response.

## Usage

Use `updateRecipeNotification` to allow users to change recipe alert timings, notification levels, and more. This example adds an update button to a page with recipes. The page must contain form elements for the information required to update the notification, like the alert timing. To display a toast message when updating a recipe notification, use the `lightning/platformShowToastEvent` module.

```javascript
import { LightningElement, api } from "lwc";
import { updateRecipeNotification } from "lightning/analyticsWaveApi";
import { ShowToastEvent } from "lightning/platformShowToastEvent";

export default class UpdateRecipeNotification extends LightningElement {
  @api rId; // or fetch the ID of the recipe
  notification = {
    longRunningAlertInMins: 30,
    notificationLevel: "Always",
  };

  update(event) {
    updateRecipeNotification({ id: this.rId, recipeNotification: this.notification })
      .then(() => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Success",
            message: "Recipe notification updated",
            variant: "success",
          }),
        );
      })
      .catch((error) => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Error updating recipe notification",
            message: error.body.message,
            variant: "error",
          }),
        );
      });
  }
}
```

This button calls the `updateRecipeNotification()` method.


```html
<template>
  <lightning-button
    label="Update Recipe Notification"
    icon-name="utility:play"
    icon-position="right"
    onclick={update}
  ></lightning-button>
</template>
```
