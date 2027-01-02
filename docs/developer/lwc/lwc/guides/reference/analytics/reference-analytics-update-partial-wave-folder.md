---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ddb719b4fc7f88d43e9527df3056fd02778dabf01905923b03a7b00df23037b3
title: updatePartialWaveFolder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/analytics/reference-analytics-update-partial-wave-folder.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-analytics-update-partial-wave-folder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4abda47a174728b9b0cd85c46766f0d134ddc4a076fe87c872863fb5fa6a4d71
products:
  - Salesforce Platform
---
# `updatePartialWaveFolder`

Performs a partial a specific CRM Analytics folder by ID.

## Syntax

```javascript
import { updatePartialWaveFolder } from 'lightning/analyticsWaveApi';
updatePartialWaveFolder({ folderId: string, folder: BaseWaveFolderInput }): Promise<WaveFolder>
```

## CRM Analytics API Resource

```html
PATCH /wave/folders/${folderId}
```

`updatePartialWaveFolder` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_folders_id.htm).

## Parameters

| Parameter Name | Type   | Description                                                                                                                                                                                       | Required?                                  |
| -------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `folderId`     | String | The ID of the folder.                                                                                                                                                                             | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `folder`       | Object | The folder to update. Use a [Base Wave Folder Input](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_requests_base_wave_folder_input.htm) resource. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- A Promise object that resolves with the [Wave Folder](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_wave_folder.htm) response.

## Usage

Use `updatePartialWaveFolder` to allow users to update minimal folder details, like the label and icon. This example adds an update button to a page with folders. The page must contain form elements for the information required to update the folder. Updating a folder displays a toast message using the `lightning/platformShowToastEvent` module.

```javascript
import { LightningElement, api } from "lwc";
import { updatePartialWaveFolder } from "lightning/analyticsWaveApi";
import { ShowToastEvent } from "lightning/platformShowToastEvent";

export default class UpdatePartialWaveFolder extends LightningElement {
  @api fId; // or fetch the ID of the folder
  folderObj = {
    label: "Updated folder",
  };

  update(event) {
    updateWaveFolder({ id: this.fId, folder: this.folderObj })
      .then(() => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Success",
            message: "Folder updated",
            variant: "success",
          }),
        );
      })
      .catch((error) => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Error updating folder",
            message: error.body.message,
            variant: "error",
          }),
        );
      });
  }
}
```

This button calls the `updatePartialWaveFolder()` method.


```html
<template>
  <lightning-button
    label="Update Folder"
    icon-name="utility:play"
    icon-position="right"
    onclick={update}
  ></lightning-button>
</template>
```
