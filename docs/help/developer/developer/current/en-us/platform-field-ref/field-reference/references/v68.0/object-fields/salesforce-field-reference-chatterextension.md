---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b12e11e477ff0fd12027784ac5b612fb21df5d9b0c3e7b2598e42886c1f801a
title: ChatterExtension
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-chatterextension.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-chatterextension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b47d69d39b10e54bd0b9b7aba1b5df69b77dfc8192e193d12f389d51f139e83d
products:
  - Salesforce Platform
---

# ChatterExtension

Represents a Rich Publisher App that’s integrated with the Chatter publisher. This object is available in API version 41.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ChatterExtension](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_chatterextension.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CompositionComponentEnumOrId`|Aura Component Bundle ID|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`DeveloperName`|Name|string| |80| | |
|`ExtensionName`|Name|string| |32| | |
|`HeaderText`|Header Text|string| |255| | |
|`HoverText`|Hover Text|string| |255| | |
|`IconId`|Asset File ID|reference| |18| | |
|`Id`|Extension ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsProtected`|Protected Component|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`RenderComponentEnumOrId`|Aura Component Bundle ID|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |

