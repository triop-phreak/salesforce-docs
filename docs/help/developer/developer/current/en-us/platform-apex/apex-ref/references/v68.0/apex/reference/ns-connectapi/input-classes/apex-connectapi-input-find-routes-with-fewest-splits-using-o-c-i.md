---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0a9d20c99c76259f218872a383565decc45eae25fb8742953cda9530fd041a8
title: ConnectApi.FindRoutesWithFewestSplitsUsingOCIInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-find-routes-with-fewest-splits-using-o-c-i.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-find-routes-with-fewest-splits-using-o-c-i.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e140f1184291420314ad875780799b3126b7c276d301043f6eff07d00fc0958a
products:
  - Salesforce Platform
---

# ConnectApi.FindRoutesWithFewestSplitsUsingOCIInputRepresentation

Data used to calculate order fulfillment routes involving the fewest number of shipment splits, taking into account inventory availability.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`findRoutesWithFewestSplitsUsingOCIInputs`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.FindRoutesWithFewestSplitsGroupUsingOCIInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-find-routes-with-fewest-splits-group-using-o-c-i.md)>|Each list element represents a routing request for one order.|At least one element is required|54.0|
|ociExpandAttributes|Collection|The string value groupEligibilityExclusion excludes specific locations.|Optional|59.0|

**See Also**  


-   [findRoutesWithFewestSplitsUsingOCI(findRoutesWithFewestSplitsUsingOCIInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-routing-static-methods.md#findrouteswithfewestsplitsusingocifindrouteswithfewestsplitsusingociinput)

