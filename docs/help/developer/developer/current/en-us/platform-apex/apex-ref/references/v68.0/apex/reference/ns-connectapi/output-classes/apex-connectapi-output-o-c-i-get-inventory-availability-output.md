---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e076c07a33be464e3b4477732dd36e046e5d856b2c623eacbad66df3212be71c
title: ConnectApi.OCIGetInventoryAvailabilityOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-o-c-i-get-inventory-availability-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-get-inventory-availability-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 240c070104f18378925d3b7729a073434d04f91e270fe05c2514a941172cd373
products:
  - Salesforce Platform
---

# ConnectApi.OCIGetInventoryAvailabilityOutputRepresentation

Response to a request for inventory availability data.

Subclass of [ConnectApi.OCIBaseOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-base-output.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`locationGroups`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​OCILocationGroup​AvailabilityOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-location-group-availability-output.md)>|A list of inventory availability data for individual location groups.|51.0|
|`locations`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​OCILocationAvailability​OutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-location-availability-output.md)>|A list of inventory availability data for individual locations.|51.0|

**See Also**  


-   [getInventoryAvailability(inventoryAvailabilityInputRepresentation)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-omnichannelinventoryservice-static-methods.md#getinventoryavailabilityinventoryavailabilityinputrepresentation)
-   [findRoutesWithFewestSplitsUsingOCI(findRoutesWithFewestSplitsUsingOCIInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-routing-static-methods.md#findrouteswithfewestsplitsusingocifindrouteswithfewestsplitsusingociinput)
-   [ConnectApi.FindRoutesWithFewestSplitsUsingOCIOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-find-routes-with-fewest-splits-using-o-c-i-output.md)

