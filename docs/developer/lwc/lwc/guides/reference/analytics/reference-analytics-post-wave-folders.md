---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3140c519bdd1dcfa0b3f5161c6de7556bfac72b4e2253e5121e28e941c365db
title: postWaveFolders
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/analytics/reference-analytics-post-wave-folders.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-analytics-post-wave-folders.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b50275100578f3d11942b985e7c4cb7f66a89a3afa75f62e272f79c34996e764
products:
  - Salesforce Platform
---
# `postWaveFolders`

Creates a CRM Analytics folder.

## Syntax

```javascript
import { postWaveFolders } from 'lightning/analyticsWaveApi';
postWaveFolders( waveFolder : BaseWaveFolderInput ): Promise<WaveFolder>
```

## CRM Analytics API Resource

```html
POST /wave/folders
```

`postWaveFolders` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_folders.htm).

## Parameters

| Parameter Name | Type   | Description                                                                                                                                                                                       | Required?                                  |
| -------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `waveFolder`   | Object | The folder to create. Use a [Base Wave Folder Input](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_requests_base_wave_folder_input.htm) resource. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

A Promise object that resolves with the [Wave Folder](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_wave_folder.htm) response.

## Usage

Use `postWaveFolders` to create a CRM Analytics folder. For example, create a blank folder to contain analytics assets, like dashboards and components.

This example adds a create button to a page. The page must contain form elements for the information required to create the folder, like the name, label, and asset icon. Creating a folder displays a toast message using the `lightning/platformShowToastEvent` module.

```javascript
import { LightningElement, api } from "lwc";
import { postWaveFolders } from "lightning/analyticsWaveApi";
import { ShowToastEvent } from "lightning/platformShowToastEvent";

export default class PostWaveFolders extends LightningElement {
  folder = {
    name: "MyTestFolder",
    label: "My Test Folder",
  };

  create(event) {
    postWaveFolders({ waveFolder: this.folder })
      .then(() => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Success",
            message: "Folder Created",
            variant: "success",
          }),
        );
      })
      .catch((error) => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Error creating folder",
            message: error.body.message,
            variant: "error",
          }),
        );
      });
  }
}
```

This button calls the `postWaveFolders()` method.


```html
<template>
  <lightning-button
    label="Create"
    icon-name="utility:play"
    icon-position="right"
    onclick={create}
  ></lightning-button>
</template>
```
