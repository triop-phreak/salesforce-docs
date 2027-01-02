---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a562d70c38461f85aabe821c3c212a076650b71176d6fa230fdff2663083d08c
title: getReplicatedFieldsWithAdvancedProps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-replicated-fields-adv-props.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-replicated-fields-adv-props.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 976c35f6a684a44796a984bd7362258b31ca6ae5f3e7b01ded16f2ec1bf9f2c1
products:
  - Salesforce Platform
---
# `getReplicatedFieldsWithAdvancedProps`

Retrieves a collection of fields, using advanced filtering options, belonging to a CRM Analytics replicated dataset, also known as a connected object.

## Syntax

```javascript
import { getReplicatedFieldsWithAdvancedProps } from 'lightning/analyticsWaveApi';
getReplicatedFieldsWithAdvancedProps( {id: string, advancedProps: SourceObjectDataInput} ): Promise<ReplicatedFieldCollection>
```

## CRM Analytics API Resource

```html
POST /wave/replicateddatasets/${id}/fields
```

`getReplicatedFieldsWithAdvancedProps` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_replicateddatasets_id_fields.htm).

## Parameters

| Parameter Name | Type   | Description                       | Required?                                  |
| -------------- | ------ | --------------------------------- | ------------------------------------------ |
| `id`           | String | The ID of the replicated dataset. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `sourceObjectParam` | Object | The SourceObjectDataInput providing the advanced properties for filtering | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- `data`—[Replicated Field Collection](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_replicated_field_collection.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)

## Usage

There are several ways to use `getReplicatedFieldsWithAdvancedProps`. For example, you can display a list of replicated datasets and the filtered fields for each replicated dataset.

This example adds a Get button to a page with replicated datasets. The page must contain form elements for the information required to filter the fields for the replicated dataset, like 
the advanced properties names and values, and a list of fields to filter. Filtering the fields for a replicated dataset displays a toast message using the 
`lightning/platformShowToastEvent` module.

```javascript
import { LightningElement, api } from 'lwc';
import { getReplicatedFieldsWithAdvancedProps } from 'lightning/analyticsWaveApi';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class GetReplicatedFieldsWithAdvancedProps extends LightningElement {
  @api rdId; // or fetch the ID of the replicated dataset
  sourceObjectData = {
    "advancedProperties" : [
      {"name": "filterProp1", value: "filterValue1"},
      {"name": "filterProp2", value: "filterValue2"}
    ]
    "sourceObjectFields" : [ "Field1", "Field2", "Field3" ]
  };

  get(event) {
    getReplicatedFieldsWithAdvancedProps({ id: this.rdId, sourceObjectData : this.sourceObjectData })
      .then(() => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: 'Success',
            message: 'Replicated dataset fields filtered',
            variant: 'success'
          })
        );
      })
      .catch(error => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: 'Error filtering replicated dataset fields',
            message: error.body.message,
            variant: 'error'
          })
        );
      });
  }
}
```

This button calls the `getReplicatedFieldsWithAdvancedProps()` method.

```html
<template>
  <lightning-button
    label="Get Fields"
    icon-name="utility:play"
    icon-position="right"
    onclick={Get}
  ></lightning-button>
</template>
```
