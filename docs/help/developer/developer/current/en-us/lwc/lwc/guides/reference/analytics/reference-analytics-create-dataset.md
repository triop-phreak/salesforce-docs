---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21613f02a8737b542f5d07af0225a50a6d41ed4255251fba5354283c2554c317
title: createDataset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/analytics/reference-analytics-create-dataset.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-analytics-create-dataset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a094a144bdea3cd66add90d5cc5c7bb3196a29fc48f66792c3d638474dc58bac
products:
  - Salesforce Platform
---
# `createDataset`

Creates a CRM Analytics dataset.

## Syntax

```javascript
import { createDataset } from 'lightning/analyticsWaveApi';
createDataset( dataset : DatasetInput ): Promise<Dataset>
```

## CRM Analytics API Resource

```html
POST /wave/datasets
```

`createDataset` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_datasets.htm).

## Parameters

| Parameter Name | Type   | Description                                                                                                                                                                       | Required?                                  |
| -------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `dataset`      | Object | The dataset to create. Use a [Dataset Input](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_requests_dataset_input.html) resource. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

A Promise object that resolves with the [Dataset](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_dataset.htm) response.

## Usage

Use `createDataset` to create a CRM Analytics dataset. For example, create a dataset from the Accounts object.

This example adds a create button to a page. The page must contain form elements for the information required to create the dataset, like the dataset type. Creating a dataset displays a toast message using the `lightning/platformShowToastEvent` module.

```javascript
import { LightningElement, api } from "lwc";
import { createDataset } from "lightning/analyticsWaveApi";
import { ShowToastEvent } from "lightning/platformShowToastEvent";

export default class CreateDataset extends LightningElement {
  dataset = {
    type: "Default",
  };

  create(event) {
    createDataset({ dataset: this.dataset })
      .then(() => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Success",
            message: "Dataset Created",
            variant: "success",
          }),
        );
      })
      .catch((error) => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Error creating dataset",
            message: error.body.message,
            variant: "error",
          }),
        );
      });
  }
}
```

This button calls the `createDataset()` method.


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
