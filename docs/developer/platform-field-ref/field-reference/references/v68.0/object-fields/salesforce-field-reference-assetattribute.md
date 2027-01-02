---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 925442d0a6dff8fef02a650cae04a424392f2066997788632e836228391a940e
title: AssetAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-assetattribute.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-assetattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc801e6d0fc157fda1a7250c5f8eab944f85803fbc2f0640ad3c8ff57aa3b315
products:
  - Salesforce Platform
---

# AssetAttribute

Stores asset attributes to track and analyze asset conditions to improve their uptime. This object is available in API version 57.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AssetAttribute](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetattribute.htm) in the *Field Service Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssetId`|Asset ID|reference| |18| | |
|`AttributeDefinitionId`|Attribute Definition ID|reference| |18| | |
|`AttributeName`|Name|string| |255| | |
|`AttributePicklistValueId`|Attribute Picklist Value ID|reference| |18| | |
|`AttributeValue`|Value|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExternalId`|External ID|string| |255| | |
|`Id`|Asset Attribute ID|id| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |

