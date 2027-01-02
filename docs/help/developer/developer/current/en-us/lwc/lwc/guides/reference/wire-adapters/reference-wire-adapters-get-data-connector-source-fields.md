---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59144e66a90b2cc7babf21031170e168d836bc96e3627a232861b25c356a764d
title: getDataConnectorSourceFields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-data-connector-source-fields.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-data-connector-source-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4881665433655480672144687e6c251c9764d26908bf7d13fe2b03ad3ecb7689
products:
  - Salesforce Platform
---
# `getDataConnectorSourceFields`

Retrieves a collection of source fields for a source object used by a CRM Analytics data connector.

## Syntax

```javascript
import { LightningElement, api, wire } from "lwc";
import { getDataConnectorSourceFields } from "lightning/analyticsWaveApi";

export default class GetDataConnectorSourceFields extends LightningElement {
  @api idOrApiName; // or fetch the ID
  @api soName; // or set the source object name
  @wire(getDataConnectorSourceFields, {
    connectorIdOrApiName: "$idOrApiName",
    sourceObjectName: "$soName",
  })
  onGetDataConnectorSourceFields({ data, error }) {
    if (error) {
      console.log("getDataConnectorSourceFields ERROR:", error);
    } else if (data) {
      console.log("getDataConnectorSourceFields RESPONSE:", data.fields);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/dataConnectors/${connectorIdOrApiName}/sourceObjects/${sourceObjectName}/fields
```

`getDataConnectorSourceFields` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_dataconnectors_connectorid_sourceobjects_sourceobjectname_fields.htm).

## Parameters

| Parameter Name         | Type   | Description                                       | Required?                                  |
| ---------------------- | ------ | ------------------------------------------------- | ------------------------------------------ |
| `connectorIdOrApiName` | String | The ID or developer name of the data connector.   | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `sourceObjectName`     | String | The source object name to request the fields for. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- `data`—[Source Field Collection](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_source_field_collection.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
