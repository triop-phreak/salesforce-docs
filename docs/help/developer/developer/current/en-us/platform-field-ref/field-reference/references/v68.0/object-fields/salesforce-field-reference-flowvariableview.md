---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8664c2a4526f18d729be11c11915716f49d75e936efaff0f2280cfd40d0a163
title: FlowVariableView
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-flowvariableview.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-flowvariableview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d7c17b68c9c5d5a72f71e8c40ef91117363a6d84e5bbc084e5e2e46c6e9455d
products:
  - Salesforce Platform
---

# FlowVariableView

Represents a variable within the flow version. This object is available in API version 46.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FlowVariableView](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_flowvariableview.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApiName`|Variable API Name|string| |255| | |
|`DataType`|Variable Data Type|string| |255| | |
|`Description`|Variable Description|string| |255| | |
|`DurableId`|Durable ID|string| |255| | |
|`FlowVersionViewId`|Flow Version View ID|string| |512| | |
|`Id`|Flow Variable View ID|id| |18| | |
|`IsCollection`|Variable allows multiple values (collection)|boolean| | | | |
|`IsInput`|Variable is available for input|boolean| | | | |
|`IsOutput`|Variable is available for output|boolean| | | | |
|`ObjectType`|Record Variable Object|string| |255| | |

