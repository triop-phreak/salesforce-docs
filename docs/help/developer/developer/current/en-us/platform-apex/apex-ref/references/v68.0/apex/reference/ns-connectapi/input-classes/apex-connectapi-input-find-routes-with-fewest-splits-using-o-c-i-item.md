---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ca3175cf75ee9d9d93c6e75cd9fc1544610250ef0b21b44e9618b6e773d1cf2
title: ConnectApi.FindRoutesWithFewestSplitsUsingOCIItemInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-find-routes-with-fewest-splits-using-o-c-i-item.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-find-routes-with-fewest-splits-using-o-c-i-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2538bb2f4c79a4b1c23a5df84932f2a28445cf0202b328c16012f580b1bdcc2
products:
  - Salesforce Platform
---

# ConnectApi.FindRoutesWithFewestSplitsUsingOCIItemInputRepresentation

A quantity of a product and a location group or location assigned to fulfill it.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`locationGroup​Identifier`|String|The External Reference of the location group or location assigned to the order item. If you specify a location group, inventory is considered for all locations belonging to that group.|Required|54.0|
|`quantity`|Double|Quantity of the product.|Required|54.0|
|`stockKeepingUnit`|String|SKU of the product.|Required|54.0|

**See Also**  


-   [findRoutesWithFewestSplitsUsingOCI(findRoutesWithFewestSplitsUsingOCIInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-routing-static-methods.md#findrouteswithfewestsplitsusingocifindrouteswithfewestsplitsusingociinput)
-   [ConnectApi.FindRoutesWithFewestSplitsUsingOCIInputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-find-routes-with-fewest-splits-using-o-c-i.md)
-   [ConnectApi.FindRoutesWithFewestSplitsGroupUsingOCIInputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-find-routes-with-fewest-splits-group-using-o-c-i.md)

