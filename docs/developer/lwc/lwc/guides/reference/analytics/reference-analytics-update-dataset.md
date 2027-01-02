---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec80023b6345ec7cc20e5d30d19854bf0da6332bab0340d70808605d25bfbfb5
title: updateDataset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/analytics/reference-analytics-update-dataset.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-analytics-update-dataset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74656c63d33c030fb4b7ba091d800c8e74ad38d7cb213f60a54b6939c3ed7b6f
products:
  - Salesforce Platform
---
# `updateDataset`

Updates a specific CRM Analytics dataset by ID.

## Syntax

```javascript
import { updateDataset } from 'lightning/analyticsWaveApi';
updateDataset({ datasetIdOrApiName: string, dataset: DatasetInput }): Promise<Dataset>
```

## CRM Analytics API Resource

```html
PUT /wave/datasets/${datasetIdOrApiName}
```

`updateDataset` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_dataset_id.htm).

## Parameters

| Parameter Name       | Type   | Description                                                                                                                                                                      | Required?                                  |
| -------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `datasetIdOrApiName` | String | The ID or API name of the dataset.                                                                                                                                               | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `dataset`            | Object | The dataset to update. Use a [Dataset Input](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_requests_dataset_input.htm) resource. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- A Promise object that resolves with the [Dataset](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_dataset.htm) response.

## Usage

Use `updateDataset` to allow users to change descriptions, labels, and more. This example adds an update button to a page with datasets. The page must contain form elements for the information required to update the dataset. Updating a dataset displays a toast message using the `lightning/platformShowToastEvent` module.

```javascript
import { LightningElement, api } from "lwc";
import { updateDataset } from "lightning/analyticsWaveApi";
import { ShowToastEvent } from "lightning/platformShowToastEvent";

export default class UpdateDataset extends LightningElement {
  @api dId; // or fetch the ID of the dataset
  dataset = {
    label: "Updated dataset",
  };

  update(event) {
    updateDataset({ datasetIdOrApiName: this.dId, dataset: this.dataset })
      .then(() => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Success",
            message: "Dataset updated",
            variant: "success",
          }),
        );
      })
      .catch((error) => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Error updating dataset",
            message: error.body.message,
            variant: "error",
          }),
        );
      });
  }
}
```

This button calls the `updateDataset()` method.


```html
<template>
  <lightning-button
    label="Update Dataset"
    icon-name="utility:play"
    icon-position="right"
    onclick={update}
  ></lightning-button>
</template>
```
