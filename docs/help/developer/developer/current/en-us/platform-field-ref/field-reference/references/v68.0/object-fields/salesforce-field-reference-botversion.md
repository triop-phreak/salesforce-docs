---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42119f415c76e95b28bd78402fc858592aff4df1410dc758089afa8c7bdf47f7
title: BotVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-botversion.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-botversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 998ad557aebc3007d0c3a8cdba51286539db2a01a904b22e278e171fd7dc3b99
products:
  - Salesforce Platform
---

# BotVersion

Represents a version of a bot or agent defined by a BotDefinition record. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [BotVersion](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_botversion.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BotDefinitionId`|Bot ID|reference| |18| | |
|`CopilotPrimaryLanguage`|Agent Primary Language|picklist| |255| | |
|`CopilotSecondaryLanguages`|Agent Secondary Languages|string| |1333| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Object Name|string| |80| | |
|`Id`|Bot Version ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`ToneType`|Tone Type|picklist| |255| | |
|`VersionNumber`|Version Number|int|9| | | |

