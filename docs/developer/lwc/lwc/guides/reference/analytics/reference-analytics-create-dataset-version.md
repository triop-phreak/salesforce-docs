---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dbd377a6876859b99b4c3dd61ccf55314f71766788bc0eefeee261215a004da1
title: createDatasetVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/analytics/reference-analytics-create-dataset-version.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-analytics-create-dataset-version.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51f4ec14639178fa48b69fb3b5d633ed21dae139b88a3913d534d9c8d265cc4d
products:
  - Salesforce Platform
---
# `createDatasetVersion`

Creates a version of a CRM Analytics dataset.

## Syntax

```javascript
import { createDatasetVersion } from 'lightning/analyticsWaveApi';
createDatasetVersion( DATASETVERSION : RestoreDatasetVersionInput ): Promise<RestoreDataset>
```

## CRM Analytics API Resource

```html
POST /wave/datasets/${datasetIdOrApiName}/versions
```

`createDatasetVersion` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_datasets_id_versions.htm).

## Parameters

| Parameter Name   | Type   | Description                                                                                                                                                                                                               | Required?                                  |
| ---------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `datasetVersion` | Object | The dataset version to create. Use a [Restore Dataset Version Input](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_requests_restore_dataset_version_input.html) resource. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- A Promise object that resolves with the [Restore Dataset Version](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_restore_dataset_version.htm) response.

## Usage

Use `createDatasetVersion` to create a version of a CRM Analytics dataset. For example, create a version of the Accounts dataset with updated data.

This example adds a create button to a page. The page must contain form elements for the information required to create the dataset version, like the dataset ID. Creating a dataset version displays a toast message using the `lightning/platformShowToastEvent` module.

```javascript
import { LightningElement, api } from "lwc";
import { createDatasetVersion } from "lightning/analyticsWaveApi";
import { ShowToastEvent } from "lightning/platformShowToastEvent";

export default class CreateDatasetVersion extends LightningElement {
  datasetVersion = {
    datasetIdOrApiName: "0Fbxx000000xxxxxx",
    sourceVersion: {
      sourceVersion: {
        id: "0Fcxx000000xxxxxx",
      },
    },
  };

  create(event) {
    createDatasetVersion({ datasetVersion: this.datasetVersion })
      .then(() => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Success",
            message: "Dataset Version Created",
            variant: "success",
          }),
        );
      })
      .catch((error) => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Error creating dataset version",
            message: error.body.message,
            variant: "error",
          }),
        );
      });
  }
}
```

This button calls the `createDatasetVersion()` method.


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
