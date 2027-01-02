---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 045aa99595d5eb8e2d14d66554afcc4ce9770443bf3b306c850c244dea5c0362
title: ConnectApi.FindRoutesWithFewestSplitsInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-find-routes-with-fewest-splits.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-find-routes-with-fewest-splits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb8c7d3a6cdcb7c455741f0787bdb3c58bc7b6542451fb253a0b7b4c6b4dcc93
products:
  - Salesforce Platform
---

# ConnectApi.FindRoutesWithFewestSplitsInputRepresentation

Data used to calculate order fulfillment routes involving the fewest number of shipment splits.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`locationAvailable​Inventory`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​LocationAvailability​InputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-location-availability.md)>|Each list element represents the available quantity of a product at an inventory location.|At least one element is required|51.0|
|`maximumNumber​OfSplits`|Integer|The maximum allowable number of shipment splits. Routing options that involve more than this number of splits are not returned. Each split represents an additional shipment. Specifying a maximum of 0 returns only locations that can fulfill the entire order in a single shipment. A maximum of 1 returns combinations of locations that can fulfill the order in one or two shipments, and so on.|Required|51.0|
|`orderedQuantities`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​QuantityWithSku​InputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-quantity-with-sku.md)>|Each list element represents a quantity of a product to be routed for fulfillment.|At least one element is required|51.0|

**See Also**  


-   [findRoutesWithFewestSplits(findRoutesWithFewestSplitsInputRepresentation)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-routing-static-methods.md#findrouteswithfewestsplitsfindrouteswithfewestsplitsinputrepresentation)

