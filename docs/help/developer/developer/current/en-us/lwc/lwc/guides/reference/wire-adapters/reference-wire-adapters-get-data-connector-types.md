---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0597e1dc7b9731a7e2af40f7043ca50f4090c5431b0f3daaa0db6530c00f708f
title: getDataConnectorTypes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-data-connector-types.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-data-connector-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eeec66dff47cb58b49ce30df0d723aaeeba542ee3cf2b675d0f6c3aef1758dc8
products:
  - Salesforce Platform
---
# `getDataConnectorTypes`

Retrieves the collection of CRM Analytics data connector types.

## Syntax

```javascript
import { LightningElement, api, wire } from "lwc";
import { getDataConnectorTypes } from "lightning/analyticsWaveApi";

export default class GetDataConnectorTypes extends LightningElement {
  @wire(getDataConnectorTypes, {})
  onGetDataConnectorTypes({ data, error }) {
    if (error) {
      console.log("getDataConnectorTypes() ERROR:", error);
    } else if (data) {
      console.log("getDataConnectorTypes() RESPONSE:", data.types);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/dataConnectorTypes
```

`getDataConnectorTypes` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_dataconnectortypes.htm).

## Parameters

No parameters are needed.

## Returns

- `data`—[Data Connector Type Collection](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_data_connector_type_collection.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
