---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c51e992431712376c18fc73a81991d2d700aae886da6c8ee02ea51e3e3b5dc32
title: ConnectApi.FindRoutesWithFewestSplitsGroupUsingOCIInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-find-routes-with-fewest-splits-group-using-o-c-i.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-find-routes-with-fewest-splits-group-using-o-c-i.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 408188da0df486577ddf75b88ee4c309c45fb7b3f450ae5af4aad39fe07236b0
products:
  - Salesforce Platform
---

# ConnectApi.FindRoutesWithFewestSplitsGroupUsingOCIInputRepresentation

Data used to calculate inventory availability and fulfillment routes for one order involving the fewest number of shipment splits.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`excludeLocations`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<`String`>|List of locations to exclude from the routing calculations.|Optional|55.0|
|`maximumNumber​OfSplits`|Integer|Maximum allowable number of shipment splits. Routing options that involve more than this number of splits are not returned. Each split represents an additional shipment. Specifying a maximum of 0 returns only locations that can fulfill the entire order in a single shipment. A maximum of 1 returns combinations of locations that can fulfill the order in one or two shipments, and so on.|Required|54.0|
|`orderedItems`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.FindRoutesWithFewestSplits​UsingOCIItemInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-find-routes-with-fewest-splits-using-o-c-i-item.md)>|Each list element represents a quantity of a product to be routed for fulfillment and the assigned location group or location.|At least one element is required|54.0|

**See Also**  


-   [findRoutesWithFewestSplitsUsingOCI(findRoutesWithFewestSplitsUsingOCIInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-routing-static-methods.md#findrouteswithfewestsplitsusingocifindrouteswithfewestsplitsusingociinput)
-   [ConnectApi.FindRoutesWithFewestSplitsUsingOCIInputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-find-routes-with-fewest-splits-using-o-c-i.md)

