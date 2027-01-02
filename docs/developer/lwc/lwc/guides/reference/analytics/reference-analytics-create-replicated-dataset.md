---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d037dfa5e0c11e9fb01c5e79fd19fb1d9c369bab4221b0921476750c30854df
title: createReplicatedDataset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/analytics/reference-analytics-create-replicated-dataset.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-analytics-create-replicated-dataset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0518b2e58f07755ff18d2f8e4ba47ce6952f75f24bc45f8790efa5fac538f830
products:
  - Salesforce Platform
---
# `createReplicatedDataset`

Creates a replicated dataset, also known as a connected object.

## Syntax

```javascript
import { createReplicatedDataset } from 'lightning/analyticsWaveApi';
createReplicatedDataset( replicated Dataset : ReplicatedDatasetInputRepresentation ): Promise<ReplicatedDatasetRepresentation>
```

## CRM Analytics API Resource

```html
POST /wave/replicatedDatasets
```

`createReplicatedDataset` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_replicateddatasets.htm).

## Parameters

| Parameter Name      | Type   | Description                                                                                                                                                                                                              | Required?                                  |
| ------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------ |
| `replicatedDataset` | Object | The connected object instance to create. Use a [Replicated Dataset Input](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_requests_replicated_dataset_input.htm) resource. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- A Promise object that resolves with the [Replicated Dataset](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_replicated_dataset.htm) response.

## Usage

Use `createReplicatedDataset` to create a connected object. For example, create a connected object for Asset data with the _connectorId_, _connectionMode_, and _sourceObjectName_.

This example adds a create button to a page. The page must contain form elements for the information required to create the connected object, like the _sourceObjectName_. Creating a connected object displays a toast message using the `lightning/platformShowToastEvent` module.

```javascript
import { LightningElement, api } from 'lwc';
import { createReplicatedDataset } from 'lightning/analyticsWaveApi';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class CreateReplicatedDataset extends LightningElement {
  @api connectId; // or fetch the ID of the connector to create the dataset from
  replicatedDataset = {
    "connectorId" : $connectId,
    "connectionMode" : "incremental",
    "sourceObjectName" : "Asset"
  };

  create(event) {
    createReplicatedDataset({ replicatedDataset: this.replicatedDataset } })
      .then(() => {
      this.dispatchEvent(
          new ShowToastEvent({
          title: 'Success',
          message: 'Connected Object Created',
          variant: 'success'
          })
      );
    })
    .catch(error => {
      this.dispatchEvent(
        new ShowToastEvent({
            title: 'Error creating connected object',
            message: error.body.message,
            variant: 'error'
        })
      );
    });
  }
}

```

This button calls the `createReplicatedDataset()` method.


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
