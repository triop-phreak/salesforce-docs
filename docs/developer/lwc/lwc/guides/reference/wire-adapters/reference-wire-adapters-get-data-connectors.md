---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5758ecdd8ac971ccf8c68dc655b50a5020c2521de23b456d5b5463049be06b5c
title: getDataConnectors
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-data-connectors.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-data-connectors.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e15c0299f269b6e1ccd75dbae10de6e916c701aff6fa81368ac649f2d2f88e82
products:
  - Salesforce Platform
---
# `getDataConnectors`

Retrieves a collection of CRM Analytics data connectors.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getDataConnectors } from "lightning/analyticsWaveApi";

export default class GetDataConnectors extends LightningElement {
  @wire(getDataConnectors, {
    connectorType: ["SfdcLocal"],
  })
  onGetDataConnectors({ data, error }) {
    if (error) {
      console.log("getDataConnectors ERROR:", error);
    } else if (data) {
      console.log("getDataConnectors RESPONSE:", data.dataConnectors);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/dataConnectors
```

`getDataConnectors` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_dataconnectors.htm).

## Parameters

These parameters are optional.

| Parameter Name  | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `category`      | String | Filters the collection to include only data connectors belonging to the specified category.<ul><li>`AdvancedPropertiesSupport` (Connector supports Advanced Properties)</li><li>`BatchRead` (Read/Input Connector that performs batch reads, instead of live queries)</li><li>`Direct` (Direct/Live Connector)</li><li>`FileBased` (File-based Connector)</li><li>`FilterSupport` (Connector supports pass-through filter)</li><li>`MuleSoft` (MuleSoft Connector)</li><li>`Output` (Write/Output/Target Connector)</li><li>`Private` (Private Connector that performs batch reads instead of live queries)</li></ul> |
| `connectorType` | String | Filters the collection to include only data connectors belonging to the specified connector type. The list of valid values can be found [here](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_dev_guide_rest_enums.htm#ConnectWaveDataConnectorTypeEnum_desc).                                                                                                                                                                                                                                                                                                         |
| `folderId`      | String | Filters the collection to only contain data connectors for the specified folder. The ID can be the requesting user's ID for data connectors in the user's private folder.                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `scope`         | String | Scope type to apply to the collection results. <ul><li>`CreatedByMe`</li><li>`Mru` (Most Recently Used)</li><li>`SharedWithMe`</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |

## Returns

- `data`—[Data Connector Collection](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_data_connector_collection.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
