---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1ef4efc2ff008b48bcee7a813b2cd9970df8f5faa5ad05d05586cc82d3a142d
title: deleteDataset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/analytics/reference-analytics-delete-dataset.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-analytics-delete-dataset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84ab2811c383a4cfae7c9b07cd295df5ef1b12eba0e265f0e3ec078237a17ffa
products:
  - Salesforce Platform
---
# `deleteDataset`

Deletes a specific CRM Analytics dataset by ID or developer name.

## Syntax

```javascript
import { deleteDataset } from 'lightning/analyticsWaveApi';
deleteDataset({ datasetIdOrApiName: string }): Promise<void>
```

## CRM Analytics API Resource

```html
DELETE /wave/datasets/${datasetIdOrApiName}
```

`deleteDataset` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_dataset_id.htm).

## Parameters

| Parameter Name       | Type   | Description                              | Required?                                  |
| -------------------- | ------ | ---------------------------------------- | ------------------------------------------ |
| `datasetIdOrApiName` | String | The ID or developer name of the dataset. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

The return type is `void`.

## Usage

There are several ways to use `deleteDataset`. For example, you can display a list of datasets and enable delete on each dataset on the list.

This example adds a delete button to a page with datasets. Deleting a dataset displays a toast message using the `lightning/platformShowToastEvent` module.

```javascript
import { LightningElement, api } from "lwc";
import { deleteDataset } from "lightning/analyticsWaveApi";
import { ShowToastEvent } from "lightning/platformShowToastEvent";

export default class DeleteDataset extends LightningElement {
  @api idOrApiName; // or fetch the ID or developer name

  delete(event) {
    deleteDataset({ datasetIdOrApiName: this.idOrApiName })
      .then(() => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Success",
            message: "Dataset Deleted",
            variant: "success",
          }),
        );
      })
      .catch((error) => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Error deleting dataset",
            message: error.body.message,
            variant: "error",
          }),
        );
      });
  }
}
```

This button calls the `deleteDataset()` method.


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
