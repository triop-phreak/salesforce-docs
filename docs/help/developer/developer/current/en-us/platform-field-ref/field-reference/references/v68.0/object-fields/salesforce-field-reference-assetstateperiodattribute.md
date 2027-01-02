---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e39c3fab0cfe5e0559a543dc5cb9662219b4ff76729023bcfe44b9310dd9f57
title: AssetStatePeriodAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-assetstateperiodattribute.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-assetstateperiodattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e7954b4a435ed539445498207e03fe300944c657343cbac212ad8fa80d2deb3
products:
  - Salesforce Platform
---

# AssetStatePeriodAttribute

Represents a virtual object that holds the key-value pair of the asset attribute in a specified asset state period. This object is a child object of AssetStatePeriod. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AssetStatePeriodAttribute](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetstateperiodattribute.htm) in the *Object Reference for the Salesforce Platform* and *Transaction Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssetStatePeriodId`|Asset State Period ID|reference| |18| | |
|`AttributeDefinitionId`|Attribute Definition ID|reference| |18| | |
|`AttributeName`|Name|string| |255| | |
|`AttributePicklistValueId`|Attribute Picklist Value ID|reference| |18| | |
|`AttributeValue`|Value|string| |255| | |
|`CreatedById`|User ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExternalId`|External ID|string| |255| | |
|`Id`|Asset State Period Attribute ID|id| |18| | |
|`LastModifiedById`|User ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

