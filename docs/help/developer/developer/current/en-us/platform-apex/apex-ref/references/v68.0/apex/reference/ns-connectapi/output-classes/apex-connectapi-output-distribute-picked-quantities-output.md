---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7fbd80a70a4a87de0f2c73d03ff6fa095a96f8061669ec35ce164dca540cc948
title: ConnectApi.DistributePickedQuantitiesOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-distribute-picked-quantities-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-distribute-picked-quantities-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd007a76213673e4e50af40a3411b2141df2067566ee91a490559ab2a5ba546f
products:
  - Salesforce Platform
---

# ConnectApi.DistributePickedQuantitiesOutputRepresentation

Output representation of where the quantities were distributed in orders and any remaining quantity

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`fullyDistributed​OrdersList`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.OrderQuantitiesOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-quantities-output.md)>|Orders that have all quantities distributed.|58.0|
|`notDistributed​OrdersList`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.OrderQuantitiesOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-quantities-output.md)>|Orders that have no quantities available after distribution.|58.0|
|`partially​Distributed​OrdersList`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.OrderQuantitiesOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-quantities-output.md)>|Orders that have partially distributed quantities after distribution.|58.0|
|`quantities​RemainingList`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.ItemQuantityOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-item-quantity-output.md)>|Quantities remaining after the distribution.|58.0|

