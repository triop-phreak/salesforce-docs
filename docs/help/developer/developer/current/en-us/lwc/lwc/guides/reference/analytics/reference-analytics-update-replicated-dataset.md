---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04889983a2019e83d1f25a07888d5dc83124bb1db95e6157e1fd1745073a2957
title: updateReplicatedDataset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/analytics/reference-analytics-update-replicated-dataset.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-analytics-update-replicated-dataset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ac3f8c7585bf00e0ee536a11bb800f04157394cd784935120828deb3c0d1554
products:
  - Salesforce Platform
---
# `updateReplicatedDataset`

Updates a CRM Analytics replicated dataset by ID.

## Syntax

```javascript
import { updateReplicatedDataset } from 'lightning/analyticsWaveApi';
updateReplicatedDataset({ id: string, replicatedDataset: ReplicatedDatasetInput }): Promise<ReplicatedDataset>
```

## CRM Analytics API Resource

```html
PATCH /wave/replicatedDatasets/${id}
```

`updateReplicatedDataset` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_replicateddatasets_id.htm).

## Parameters

| Parameter Name      | Type   | Description                                                                                                                                                                                                                   | Required?                                  |
| ------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `id`                | String | The ID of the replicated dataset.                                                                                                                                                                                             | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `replicatedDataset` | Object | The replicated dataset information to update. Use a [Replicated Dataset Input](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_requests_replicated_dataset_input.htm) resource. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- A Promise object that resolves with the [Replicated Dataset](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_replicated_dataset.htm) response.

## Usage

There are several ways to use `updateReplicatedDataset`. For example, you can display a list of replicated datasets and update the connection mode, the full refresh setting, or the pass through filter.

This example adds an update button to a page with replicated datasets. The page must contain form elements for the information required to update the replicated dataset, like the connection mode. Updating a replicated dataset displays a toast message using the `lightning/platformShowToastEvent` module.

```javascript
import { LightningElement, api } from "lwc";
import { updateReplicatedDataset } from "lightning/analyticsWaveApi";
import { ShowToastEvent } from "lightning/platformShowToastEvent";

export default class UpdateReplicatedDataset extends LightningElement {
  @api rdId; // or fetch the ID of the replicated dataset
  rdataset = {
    connectionMode: "full",
    fullRefresh: true,
  };

  update(event) {
    updateReplicatedDataset({ id: this.rdId, replicatedDataset: this.rdataset })
      .then(() => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Success",
            message: "Replicated dataset updated",
            variant: "success",
          }),
        );
      })
      .catch((error) => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Error updating replicated dataset",
            message: error.body.message,
            variant: "error",
          }),
        );
      });
  }
}
```

This button calls the `updateReplicatedDataset()` method.


```html
<template>
  <lightning-button
    label="Update"
    icon-name="utility:play"
    icon-position="right"
    onclick={Update}
  ></lightning-button>
</template>
```
