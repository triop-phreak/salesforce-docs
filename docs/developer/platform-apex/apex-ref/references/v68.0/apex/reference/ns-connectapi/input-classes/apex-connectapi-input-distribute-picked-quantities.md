---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 142de0e233f778226b8ad0ffb8d245805e801090812f4e6fb61da461d94902d7
title: ConnectApi.DistributePickedQuantitiesInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-distribute-picked-quantities.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-distribute-picked-quantities.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b38057a506af64822a5251d3a941eb39fe23520313b7539118a54f2fbf70e9a
products:
  - Salesforce Platform
---

# ConnectApi.DistributePickedQuantitiesInputRepresentation

Input representation to Distribute Picked Quantities

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`distributeToOrders`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.DistributeToOrdersInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-distribute-to-orders.md)>|List of orders that need quantities distributed.| |58.0|
|`optimization​Criteria`|String|Criteria used for distributing picked quantities to orders.| |58.0|
|`quantities​PickedList`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.ItemQuantityInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-item-quantity.md)>|Quantities for each item picked.| |58.0|

