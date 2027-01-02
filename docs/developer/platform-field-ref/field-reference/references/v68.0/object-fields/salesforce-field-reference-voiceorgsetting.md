---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a30aa6eee010954cfe404e11f2f8b1c70d88bb1df223004d3a673c171435d89f
title: VoiceOrgSetting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-voiceorgsetting.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-voiceorgsetting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d69218c01f0aa55be66f3939ae936c9dc6e86754a10ad5945b9ed735cc809ca5
products:
  - Salesforce Platform
---

# VoiceOrgSetting

Represents the org's customized voice settings. This object is available in API version 46.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [VoiceOrgSetting](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_voiceorgsetting.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ConsentMessage`|Consent Message|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomDisposition`|Custom Disposition|picklist| |255| | |
|`DefaultDisposition`|Default Disposition|picklist| |255| | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Voice Org Setting ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

