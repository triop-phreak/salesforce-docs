---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac236fad15f1e1166959fb447284847396da998395dd213c4e2f767fba789e71
title: ConnectApi.OrderShipmentCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-order-shipment-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-shipment-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c1321d075a4451ca904e9ce89b4deda48c7a331f80625b187162c203f366c05
products:
  - Salesforce Platform
---

# ConnectApi.OrderShipmentCollection

Collection of order shipments.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`count`|Integer|Total number of records returned in the collection.|52.0|
|`currentPageToken`|String|Token identifying the current page of order shipments.|52.0|
|`currentPageUrl`|String|URL to the current page of order shipments.|52.0|
|`nextPageToken`|String|Token identifying the next page of order shipments.|52.0|
|`nextPageUrl`|String|URL to the next page of order shipments.|52.0|
|`previousPageToken`|String|Token identifying the previous page of order shipments.|52.0|
|`previousPageUrl`|String|URL to the previous page of order shipments.|52.0|
|`shipments`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​OrderShipment`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-shipment.md)>|Collection of order shipments.|52.0|
|`sortOrder`|[`ConnectApi.​OrderShipmentSort`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiordershipmentsort)|Sort order for order shipments. Values are:<ul><li>`ExpectedDeliveryDateAsc`—Sorts by the oldest expected delivery date.</li><li>`ExpectedDeliveryDateDesc`—Sorts by the most recent expected delivery date.</li><li>`ShipmentNumberAsc`—Sorts by shipment number in ascending order (0–9).</li><li>`ShipmentNumberDesc`—Sorts by shipment number in descending order (9–0).</li></ul>|52.0|

