---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f35c5e0c9c847625c18a621d2ec40a8877b0493a2a95c6cd879c4c7cb118940
title: deleteWaveFolder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/analytics/reference-analytics-delete-wave-folder.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-analytics-delete-wave-folder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b73cd44782b1961c4ae03b7fca7f4b7f6e633ae2c1d9fc2bd836576fc1d6eff
products:
  - Salesforce Platform
---
# `deleteWaveFolder`

Deletes a specific CRM Analytics folder by ID.

## Syntax

```javascript
import { deleteWaveFolder } from 'lightning/analyticsWaveApi';
deleteWaveFolder({ folderId: string }): Promise<void>
```

## CRM Analytics API Resource

```html
DELETE /wave/folders/${folderId}
```

`deleteWaveFolder` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_folders_id.htm).

## Parameters

| Parameter Name | Type   | Description                         | Required?                                  |
| -------------- | ------ | ----------------------------------- | ------------------------------------------ |
| `folderId`     | String | The ID of the CRM Analytics folder. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

The return type is `void`.

## Usage

There are several ways to use `deleteWaveFolder`. For example, you can display a list of folders and enable delete on each folder on the list.

This example adds a delete button to a page with folders. Deleting a folder displays a toast message using the `lightning/platformShowToastEvent` module.

```javascript
import { LightningElement, api } from "lwc";
import { deleteWaveFolder } from "lightning/analyticsWaveApi";
import { ShowToastEvent } from "lightning/platformShowToastEvent";

export default class DeleteWaveFolder extends LightningElement {
  @api id; // or fetch the ID

  delete(event) {
    deleteWaveFolder({ folderId: this.id })
      .then(() => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Success",
            message: "Analytics Folder Deleted",
            variant: "success",
          }),
        );
      })
      .catch((error) => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Error deleting folder",
            message: error.body.message,
            variant: "error",
          }),
        );
      });
  }
}
```

This button calls the `deleteWaveFolder()` method.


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
