---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a89de54e7a6878faedf6dae628fb27794f3623b385070d4c177516f3409703f5
title: getReplicatedFields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-replicated-fields.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-replicated-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58e92cd13715387cf90cba6556b573304f388190ce4b8e0e6dd4187295ff6d74
products:
  - Salesforce Platform
---
# `getReplicatedFields`

Retrieves a collection of fields belonging to a CRM Analytics replicated dataset, also known as a connected object.

## Syntax

```javascript
import { LightningElement, api wire } from 'lwc';
import { getReplicatedFields } from 'lightning/analyticsWaveApi';

export default class GetReplicatedFields extends LightningElement {
  @api rdId; // or fetch the ID of the replicated dataset
  @wire(getReplicatedFields, {
    id: '$rdId'
  })
  onGetReplicatedFields({data, error}) {
    if (error) {
      console.log('getReplicatedFields ERROR:', error);
    } else if (data) {
      console.log('getReplicatedFields RESPONSE:', data.fields);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/replicateddatasets/${id}/fields
```

`getReplicatedFields` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_replicateddatasets_id_fields.htm).

## Parameters

| Parameter Name | Type   | Description                       | Required?                                  |
| -------------- | ------ | --------------------------------- | ------------------------------------------ |
| `id`           | String | The ID of the replicated dataset. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- `data`—[Replicated Field Collection](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_replicated_field_collection.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
