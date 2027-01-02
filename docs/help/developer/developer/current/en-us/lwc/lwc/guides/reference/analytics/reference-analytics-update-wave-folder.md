---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8891bb5155c8da1ca4ce7e335c54ffc0af8dde9e4d480a1a881a925f7ac8b3bf
title: updateWaveFolder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/analytics/reference-analytics-update-wave-folder.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-analytics-update-wave-folder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 924c99c8699333bd0b2303da85f88c921b574fbf26ce57adb3765c9b8daa3b1d
products:
  - Salesforce Platform
---
# `updateWaveFolder`

Updates a specific CRM Analytics folder by ID.

## Syntax

```javascript
import { updateWaveFolder } from 'lightning/analyticsWaveApi';
updateWaveFolder({ folderId: string, folder: BaseWaveFolderInput }): Promise<WaveFolder>
```

## CRM Analytics API Resource

```html
PUT /wave/folders/${folderId}
```

`updateWaveFolder` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_folders_id.htm).

## Parameters

| Parameter Name | Type   | Description                                                                                                                                                                                       | Required?                                  |
| -------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `folderId`     | String | The ID of the folder.                                                                                                                                                                             | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `folder`       | Object | The folder to update. Use a [Base Wave Folder Input](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_requests_base_wave_folder_input.htm) resource. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- A Promise object that resolves with the [Wave Folder](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_wave_folder.htm) response.

## Usage

Use `updateWaveFolder` to allow users to change folder name, label, status, sharing, and more. This example adds an update button to a page with folders. The page must contain form elements for the information required to update the folder. Updating a folder displays a toast message using the `lightning/platformShowToastEvent` module.

```javascript
import { LightningElement, api } from "lwc";
import { updateWaveFolder } from "lightning/analyticsWaveApi";
import { ShowToastEvent } from "lightning/platformShowToastEvent";

export default class UpdateWaveFolder extends LightningElement {
  @api fId; // or fetch the ID of the folder
  folderObj = {
    label: "Updated folder",
    isPinned: false,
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

This button calls the `updateWaveFolder()` method.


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
