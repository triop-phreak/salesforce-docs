---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 392f2f41d97c33525a31e720e1ccebe3ba672fb872d6e94f1eb6c9e494db2bb0
title: OwnerChangeOptionInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-ownerchangeoptioninfo.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-ownerchangeoptioninfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2048257e4ec20626d63250618385dd73f0a1aa2e3f4e3a0e95eece0cd309be82
products:
  - Salesforce Platform
---

# OwnerChangeOptionInfo

Represents default and optional actions that can be performed when a record’s owner is changed. Available in API version 35.0 and later, but to query for change owner metadata, use the OwnerChangeOptionInfo object in Tooling API instead. For more information, see [OwnerChangeOptionInfo](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_ownerchangeoptioninfo.htm) in the Tooling API.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OwnerChangeOptionInfo](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_ownerchangeoptioninfo.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`DefaultValue`|Default Value|boolean| | | | |
|`DurableId`|Durable ID|string| |255| | |
|`EntityDefinitionId`|Entity Definition ID|string| |70| | |
|`Id`|Change Owner Option ID|id| |18| | |
|`IsEditable`|Is Editable|boolean| | | | |
|`Label`|Label|string| |150| | |
|`Name`|Name|string| |150| | |
|`ParentId`|Change Owner Option ID|string| |70| | |

