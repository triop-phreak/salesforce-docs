---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6bce916875eb7b7505d23068f776687a2b777e550f7d9ec44486caf1aa2e90f
title: updateDatasetVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/analytics/reference-analytics-update-dataset-version.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-analytics-update-dataset-version.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0b25abb26e81c3bff47a98ccf66921d4fd1070a42fafbfb1e38439a83d87dc4
products:
  - Salesforce Platform
---
# `updateDatasetVersion`

Updates a specific CRM Analytics dataset version by dataset ID and version ID.

## Syntax

```javascript
import { updateDatasetVersion } from 'lightning/analyticsWaveApi';
updateDatasetVersion({ datasetIdOrApiName: string, versionId: string, datasetVersion: DatasetVersionInput }): Promise<DatasetVersion>
```

## CRM Analytics API Resource

```html
PUT /wave/datasets/${datasetIdOrApiName}/versions/${versionId}
```

`updateDatasetVersion` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_datasets_id_versions_id.htm).

## Parameters

| Parameter Name       | Type   | Description                                                                                                                                                                                              | Required?                                  |
| -------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `datasetIdOrApiName` | String | The ID or API name of the dataset.                                                                                                                                                                       | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `versionId`          | String | The ID of the dataset version.                                                                                                                                                                           | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `datasetVersion`     | Object | The dataset version to update. Use a [Dataset Version Input](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_requests_dataset_version_input.htm) resource. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- A Promise object that resolves with the [Dataset Version](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_dataset_version.htm) response.

## Usage

Use `updateDatasetVersion` to allow users to update the predicate. This example adds an update button to a page with dataset versions. The page must contain form elements for the information required to update the dataset version. Updating a dataset version displays a toast message using the `lightning/platformShowToastEvent` module.

```javascript
import { LightningElement, api } from "lwc";
import { updateDatasetVersion } from "lightning/analyticsWaveApi";
import { ShowToastEvent } from "lightning/platformShowToastEvent";

export default class UpdateDatasetVersion extends LightningElement {
  @api dId; // or fetch the ID of the dataset
  @api vId; // or fetch the ID of the dataset version
  datasetVersion = {
    predicate: "<predicate value>",
  };

  update(event) {
    updateDatasetVersion({
      datasetIdOrApiName: this.dId,
      versionId: this.vId,
      datasetVersion: this.datasetVersion,
    })
      .then(() => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Success",
            message: "Dataset version updated",
            variant: "success",
          }),
        );
      })
      .catch((error) => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Error updating dataset version",
            message: error.body.message,
            variant: "error",
          }),
        );
      });
  }
}
```

This button calls the `updateDatasetVersion()` method.


```html
<template>
  <lightning-button
    label="Update Dataset Version"
    icon-name="utility:play"
    icon-position="right"
    onclick={update}
  ></lightning-button>
</template>
```
