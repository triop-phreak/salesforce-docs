---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79e9d1e881ba6baa32347b5dad5629bde102e5f108f5d942a04abce006cc30f5
title: getDataConnectorSourceObjectDataPreviewWithFields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-data-connector-source-object-data-previewwithfields.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-data-connector-source-object-data-previewwithfields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 478666ff9c03899e180ebabb2cee67e6f6544c12da684c91fda3d62369f73010
products:
  - Salesforce Platform
---
# `getDataConnectorSourceObjectDataPreviewWithFields`

Retrieves a preview collection of source fields for a source object used by a CRM Analytics data connector.

## Syntax

```javascript
import { LightningElement, api, wire } from "lwc";
import { getDataConnectorSourceObjectDataPreviewWithFields } from "lightning/analyticsWaveApi";

export default class GetDataConnectorSourceObjectPreviewWithFields extends LightningElement {
  @api idOrApiName; // or fetch the ID
  @api soName; // or set the source object name
  @wire(getDataConnectorSourceObjectDataPreviewWithFields, {
    connectorIdOrApiName: "$idOrApiName",
    sourceObjectName: "$soName",
  })
  onGetDataConnectorSourceObjectDataPreviewWithFields({ data, error }) {
    if (error) {
      console.log("getDataConnectorSourceObjectDataPreviewWithFields ERROR:", error);
    } else if (data) {
      console.log("getDataConnectorSourceObjectDataPreviewWithFields RESPONSE:", data.dataListJson);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/dataConnectors/${connectorIdOrApiName}/sourceObjects/${sourceObjectName}/dataPreview
```

`getDataConnectorSourceObjectDataPreviewWithFields` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_dataconnectors_connectorid_sourceobjects_sourceobjectname_datapreview.htm).

## Parameters

| Parameter Name         | Type   | Description                                               | Required?                                  |
| ---------------------- | ------ | --------------------------------------------------------- | ------------------------------------------ |
| `connectorIdOrApiName` | String | The ID or developer name of the data connector.           | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `sourceObjectName`     | String | The source object name to request the preview fields for. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- `data`—[Source Object Data](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_source_object_data.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
