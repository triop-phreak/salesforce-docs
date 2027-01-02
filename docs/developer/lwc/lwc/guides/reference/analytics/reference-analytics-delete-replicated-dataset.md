---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 002c34fcd85a40441506c3ffaf7dbdb675c3494e5926a083ed71a2ce7ff656a5
title: deleteReplicatedDataset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/analytics/reference-analytics-delete-replicated-dataset.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-analytics-delete-replicated-dataset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8377098b3586a02a10bd78a33baf3306dcf81099cf64ee59149f5436d6306f24
products:
  - Salesforce Platform
---
# `deleteReplicatedDataset`

Deletes a specific CRM Analytics replicated dataset by ID.

## Syntax

```javascript
import { deleteReplicatedDataset } from 'lightning/analyticsWaveApi';
deleteReplicatedDataset({ id: string }): Promise<void>
```

## CRM Analytics API Resource

```html
DELETE /wave/replicatedDatasets/${id}
```

`deleteReplicatedDataset` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_replicateddatasets_id.htm).

## Parameters

| Parameter Name | Type   | Description                       | Required?                                  |
| -------------- | ------ | --------------------------------- | ------------------------------------------ |
| `id`           | String | The ID of the replicated dataset. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

The return type is `void`.

## Usage

There are several ways to use `deleteReplicatedDataset`. For example, you can display a list of replicated datasets and enable delete on each replicated dataset on the list.

This example adds a delete button to a page with replicated datasets. Deleting a replicated dataset displays a toast message using the `lightning/platformShowToastEvent` module.

```javascript
import { LightningElement, api } from "lwc";
import { deleteReplicatedDataset } from "lightning/analyticsWaveApi";
import { ShowToastEvent } from "lightning/platformShowToastEvent";

export default class DeleteReplicatedDataset extends LightningElement {
  @api rdId; // or fetch the ID

  delete(event) {
    deleteReplicatedDataset({ id: this.rdId })
      .then(() => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Success",
            message: "Replicated Dataset Deleted",
            variant: "success",
          }),
        );
      })
      .catch((error) => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Error deleting replicated dataset",
            message: error.body.message,
            variant: "error",
          }),
        );
      });
  }
}
```

This button calls the `deleteReplicatedDataset()` method.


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
