---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30dc4aa7a7dad1b43895ea2ccc01d80541ef25da7764ec988e4b0f434a899455
title: updateXmd
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/analytics/reference-analytics-update-xmd.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-analytics-update-xmd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35c6205a3e1b02cf2fd0857ea04fa19e8250ff7aa4420b3c73e05315956007d5
products:
  - Salesforce Platform
---
# `updateXmd`

Updates a specific CRM Analytics user Xmd by dataset ID.

## Syntax

```javascript
import { updateXmd } from 'lightning/analyticsWaveApi';
updateXmd({ datasetId: string, versionId: string, xmd: XmdInput }): Promise<Xmd>
```

## CRM Analytics API Resource

```html
PUT /wave/datasets/${datasetId}/versions/${versionId}/xmds/user
```

`updateXmd` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_xmd_main.htm).

## Parameters

| Parameter Name | Type   | Description                                                                                                                                                           | Required?                                  |
| -------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `datasetId`    | String | The ID of the dataset.                                                                                                                                                | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `versionId`    | String | The ID of the dataset version.                                                                                                                                        | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `xmdType`      | String | The type of the Xmd. The only valid value for update is `user`.                                                                                                       | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `xmd`          | Object | The Xmd to update. Use an [Xmd Input](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_requests_xmd_input.htm) resource. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- A Promise object that resolves with the [Xmd](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_xmd.htm) response.

## Usage

Use `updateXmd` to allow users to change formats for measures and dimensions in a dataset. This example adds an update button to a page with datasets. The page must contain form elements for the information required to update the Xmd for a dataset. Updating an Xmd displays a toast message using the `lightning/platformShowToastEvent` module.

```javascript
import { LightningElement, api } from "lwc";
import { updateXmd } from "lightning/analyticsWaveApi";
import { ShowToastEvent } from "lightning/platformShowToastEvent";

export default class UpdateXmd extends LightningElement {
  @api dId; // or fetch the ID of the dataset
  @api dvId; // or fetch the ID of the dataset version
  xmd = {
    measures: [
      {
        conditionalFormatting: {},
        field: "LastModifiedDate_day_epoch",
        format: {
          delimiters: {},
        },
        label: "Last Mod Date",
        showInExplorer: true,
      },
    ],
  };

  update(event) {
    updateXmd({ datasetId: this.dId, versionId: this.dvId, xmd: this.xmd, xmdType: "user" })
      .then(() => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Success",
            message: "Xmd updated",
            variant: "success",
          }),
        );
      })
      .catch((error) => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Error updating Xmd",
            message: error.body.message,
            variant: "error",
          }),
        );
      });
  }
}
```

This button calls the `updateXmd()` method.


```html
<template>
  <lightning-button
    label="Update Xmd"
    icon-name="utility:play"
    icon-position="right"
    onclick={update}
  ></lightning-button>
</template>
```
