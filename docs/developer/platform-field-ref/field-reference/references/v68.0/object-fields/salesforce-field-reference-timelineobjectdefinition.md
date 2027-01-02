---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 990577b3ceaefd57c46c57636d5131f8ae94670deb5d8561f2b7569871a58d67
title: TimelineObjectDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-timelineobjectdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-timelineobjectdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d23880c97060522b34a69517d497377306b99d8206d8c7dbc932d398891ac30c
products:
  - Salesforce Platform
---

# TimelineObjectDefinition

Stores timeline configurations. This object is available in API version 55.0 and later.

For more information, see TimelineObjectDefinition in the *Salesforce Health Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BaseObject`|Custom Object Definition ID|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Definition`|Definition|textarea| |131072| | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Timeline Object Definition ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

