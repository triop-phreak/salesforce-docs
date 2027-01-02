---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6afef56a0883d06f1d8d8f9714571f8f5458d3e729199ca9587395264e091c08
title: ConnectApi.OrderShipmentItemCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-order-shipment-item-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-shipment-item-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9375525d20852498b16b360b1ce24fa01fc4515d1e7479732f07d9e35cb0b103
products:
  - Salesforce Platform
---

# ConnectApi.OrderShipmentItemCollection

Collection of order shipment items.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`count`|Integer|Total number of records returned in a page.|52.0|
|`currentPageToken`|String|Token identifying the current page of order shipment items.|52.0|
|`currentPageUrl`|String|URL to the current page of order shipment items.|52.0|
|`items`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​OrderShipmentItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-shipment-item.md)>|Collection of order shipment items.|52.0|
|`nextPageToken`|String|Token identifying the next page of order shipment items.|52.0|
|`nextPageUrl`|String|URL to the next page of order shipment items.|52.0|
|`previousPageToken`|String|Token identifying the previous page of order shipment items.|52.0|
|`previousPageUrl`|String|URL to the previous page of order shipment items.|52.0|
|`sortOrder`|[`ConnectApi.​OrderShipment​ItemSort`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiordershipmentitemsort)|Sort order for order shipment items. Values are:<ul><li>`IdAsc`—Sorts by ID in ascending alphanumeric order (A–Z, 0–9).</li><li>`IdDesc`—Sorts by ID in descending alphanumeric order (Z–A, 9–0).</li></ul>|52.0|

