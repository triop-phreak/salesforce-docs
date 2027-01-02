---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3722084a46e0a8cc163ddca3cf05765e4e2277faa5abf81254904d3eb32ad312
title: ServiceChannel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-servicechannel.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-servicechannel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 778fcf58a640b2c0517f902637adea02be5f94b41c7d26fb6edb61be1f0f4ff2
products:
  - Salesforce Platform
---

# ServiceChannel

Represents a channel of work items that are received from your organization—for example, cases, chats, or leads. This object is available in API version 32.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ServiceChannel](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_servicechannel.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AcwExtensionDuration`|Extension duration (seconds)|int|9| | | |
|`AfterConvoWorkMaxTime`|Duration (seconds)|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomSoundId`|Static Resource ID|reference| |18| | |
|`DeveloperName`|Developer Name|string| |80| | |
|`DoesMinimizeWidgetOnAccept`|Minimize Omni-Channel component when work is accepted|boolean| | | | |
|`DoesOverridePresenceAudio`|Override agents' audio settings|boolean| | | | |
|`HasAcwExtensionEnabled`|Let agent extend timer|boolean| | | | |
|`HasAfterConvoWorkTimer`|Override After Conversation Work settings in presence configuration|boolean| | | | |
|`HasAutoAcceptEnabled`|Automatically accept work requests|boolean| | | | |
|`Id`|Service Channel ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Service Channel Name|string| |80| | |
|`MaxExtensions`|Max Extensions|picklist| |255| | |
|`RelatedEntity`|Custom Object Definition ID|picklist| |255| | |
|`RoutingConfigurationId`|Routing Configuration ID|reference| |18| | |
|`SoundLength`|Sound Length (Seconds)|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

