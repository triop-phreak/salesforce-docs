---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93801cec9462d7a66322c56ce279dfbbc0817aba779de11a4793c05278dedb86
title: ConnectApi.OrderSummaryRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-order-summary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc108501eeb711b7f3fac340267837a9003c105cad3d05685412fecf30f23ae5
products:
  - Salesforce Platform
---

# ConnectApi.OrderSummaryRepresentation

Order summary.

| Property Name          | Type                                                                                                                              | Description                                              | Available Version |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- | ----------------- |
| `adjustmentAggregates` | [`ConnectApi.​OrderSummary​AdjustmentAggregates`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-summary-adjustment-aggregates.md)                  | Adjustment aggregates associated with the order summary. | 55.0              |
| `createdDate`          | Datetime                                                                                                                          | Created date of the order summary.                       | 51.0              |
| `fields`               | [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String,[`ConnectApi.​RecordField`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-recordfield.md)> | Map of requested order summary fields.                   | 51.0              |
| `orderNumber`          | String                                                                                                                            | Order number of the order summary.                       | 51.0              |
| `orderSummaryId`       | String                                                                                                                            | ID of the order summary.                                 | 51.0              |
| `orderedDate`          | Datetime                                                                                                                          | Ordered date of the order summary.                       | 51.0              |
| `ownerId`              | String                                                                                                                            | ID of the owner of the order summary.                    | 51.0              |
| `status`               | String                                                                                                                            | Status of the order summary.                             | 51.0              |
| `totalAmount`          | String                                                                                                                            | Total amount of the order summary.                       | 51.0              |

**See Also**

- [ConnectApi.OrderSummaryCollectionRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-order-summary-collection.md)
