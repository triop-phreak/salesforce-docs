---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01cefb425a26c9128dee96da9d36670f7f7ce9ecab103ec06ad180bb5ed01ac3
title: ConnectApi.FindRoutesWithFewestSplitsWithInventoryOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-find-routes-with-fewest-splits-with-inventory-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-find-routes-with-fewest-splits-with-inventory-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 267a83965525277679aa003883d4278d093518a949a6e8df2ea701a1c4aa44c4
products:
  - Salesforce Platform
---

# ConnectApi.FindRoutesWithFewestSplitsWithInventoryOutputRepresentation

Sets of inventory locations that can combine to fulfill an order, with availability data for those locations.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-base-output.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`inventory`|[`ConnectApi.​OCIGetInventoryAvailability​OutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-get-inventory-availability-output.md)|Inventory availability data for the location groups and locations specified in the input.|54.0|
|`targetLocations`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​AvailableLocation​OutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-available-location-output.md)>|Each entry in the list is a set of inventory locations that can combine to fulfill an order.|54.0|

**See Also**  


-   [findRoutesWithFewestSplitsUsingOCI(findRoutesWithFewestSplitsUsingOCIInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-routing-static-methods.md#findrouteswithfewestsplitsusingocifindrouteswithfewestsplitsusingociinput)
-   [ConnectApi.FindRoutesWithFewestSplitsUsingOCIOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-find-routes-with-fewest-splits-using-o-c-i-output.md)

