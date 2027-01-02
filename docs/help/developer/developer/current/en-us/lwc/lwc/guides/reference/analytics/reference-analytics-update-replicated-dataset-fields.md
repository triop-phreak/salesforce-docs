---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79550c147734bae2c6b8edafae6891bff4635d6f2aa98633e43e03b2561d77d5
title: updateReplicatedFields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/analytics/reference-analytics-update-replicated-dataset-fields.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-analytics-update-replicated-dataset-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68794f53b9ddf3f7a73bcd4cfbb004c2aa9f376ec246d81580a3bf5a1a0ce7a7
products:
  - Salesforce Platform
---
# `updateReplicatedFields`

Updates the collection of fields for a CRM Analytics replicated dataset by ID. This method merges the target replicated dataset's fields with the collection provided. Each field requires the `name` attribute, and a `fieldType` attribute is also required if it's a new field. This method can't be used to delete existing fields, but they can be skipped, which removes the field from active replication.

## Syntax

```javascript
import { updateReplicatedFields } from 'lightning/analyticsWaveApi';
updateReplicatedFields({ id: string, replicatedFields: ReplicatedFieldCollectionInput }): Promise<ReplicatedFieldCollection>
```

## CRM Analytics API Resource

```html
PATCH /wave/replicatedDatasets/${id}/fields
```

`updateReplicatedFields` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_replicateddatasets_id_fields.htm).

## Parameters

| Parameter Name     | Type   | Description                                                                                                                                                                                                                                                                              | Required?                                  |
| ------------------ | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `id`               | String | The ID of the replicated dataset.                                                                                                                                                                                                                                                        | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `replicatedFields` | Object | The collection of fields to merge into the existing fields for the replicated dataset. Use a [Replicated Field Collection Input](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_requests_replicated_field_collection_input.htm) resource. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- A Promise object that resolves with the [Replicated Field Collection](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_replicated_field_collection.htm) response.

## Usage

There are several ways to use `updateReplicatedFields`. For example, you can display a list of replicated datasets and the fields for each replicated dataset.

This example adds an update button to a page with replicated datasets. The page must contain form elements for the information required to update or create fields for the replicated dataset, like the `name` and `fieldType`. Updating the fields for a replicated dataset displays a toast message using the `lightning/platformShowToastEvent` module.

```javascript
import { LightningElement, api } from 'lwc';
import { updateReplicatedFields } from 'lightning/analyticsWaveApi';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class UpdateReplicatedFields extends LightningElement {
  @api rdId; // or fetch the ID of the replicated dataset
  replicatedFields = {
    "fields" : [
      { "name" : "Field1","isSkipped" : true }, // Updating this field
      { "name" : "Field2" } // Leaving this field unchanged
      { "name" : "Field3", "fieldType" : "text", "label" : "Field Three" } // Adding a new field
    ]
  };

  update(event) {
    updateReplicatedFields({ id: this.rdId, replicatedFields : this.replicatedFields })
      .then(() => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: 'Success',
            message: 'Replicated dataset fields updated',
            variant: 'success'
          })
        );
      })
      .catch(error => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: 'Error updating replicated dataset fields',
            message: error.body.message,
            variant: 'error'
          })
        );
      });
  }
}
```

**note:** All fields in the existing collection must be present in the PATCH request. For fields that aren’t updated, only the `name` is required.

This button calls the `updateReplicatedFields()` method.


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
