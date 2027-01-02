---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 103de328d33f872527adec6d71488a6b493526c2a9c2ef6380563815fb717547
title: ConnectApi.FindRoutesWithFewestSplitsOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-find-routes-with-fewest-splits-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-find-routes-with-fewest-splits-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90d4cad668cf5d5c056dc1b0f1f7d55a00e0a2f96435e7ada4ed996377bc461c
products:
  - Salesforce Platform
---

# ConnectApi.FindRoutesWithFewestSplitsOutputRepresentation

A list of inventory location combinations that can fulfill an order without exceeding the maximum number of shipments.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-base-output.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`targetLocations`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​AvailableLocation​OutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-available-location-output.md)>|Each element of the list is a set of inventory locations that together can fulfill the order being routed.|51.0|

**See Also**  


-   [findRoutesWithFewestSplits(findRoutesWithFewestSplitsInputRepresentation)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-routing-static-methods.md#findrouteswithfewestsplitsfindrouteswithfewestsplitsinputrepresentation)

