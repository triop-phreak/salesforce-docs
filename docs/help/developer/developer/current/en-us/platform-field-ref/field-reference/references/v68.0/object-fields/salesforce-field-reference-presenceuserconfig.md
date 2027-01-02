---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c82a9dc1432b7420cce35891cd9714b9fc3dd5a778d14a7e92c0190fb9a1d2c
title: PresenceUserConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-presenceuserconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-presenceuserconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9432b1a983b9726c0f94a402f62e0626ed255e1d0d2500c5bf713e30e97b8e1
products:
  - Salesforce Platform
---

# PresenceUserConfig

Represents a configuration that determines a presence user’s settings. This object is available in API version 32.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PresenceUserConfig](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_presenceuserconfig.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AcwExtensionDuration`|Extension duration (seconds)|int|9| | | |
|`AfterConvoWorkMaxTime`|Duration (seconds)|int|9| | | |
|`Capacity`|Capacity|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomSoundId`|Static Resource ID|reference| |18| | |
|`DeveloperName`|Developer Name|string| |80| | |
|`HasAcwExtensionEnabled`|Let agent extend timer|boolean| | | | |
|`HasAfterConvoWorkTimer`|Give agents wrap-up time after conversations|boolean| | | | |
|`Id`|Presence Configuration ID|id| |18| | |
|`InterruptibleCapacity`|Interruptible Capacity|int|9| | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Presence Configuration Name|string| |80| | |
|`MaxExtensions`|Max Extensions|picklist| |255| | |
|`OptionsIsAllowAnyDestinationFlowForTransferEnabled`|IsAllowAnyDestinationFlowForTransferEnabled|boolean| | | | |
|`OptionsIsAllowAnyDestinationProfileForTransferEnabled`|IsAllowAnyDestinationProfileForTransferEnabled|boolean| | | | |
|`OptionsIsAllowAnyDestinationQueueForTransferEnabled`|IsAllowAnyDestinationQueueForTransferEnabled|boolean| | | | |
|`OptionsIsAutoAcceptEnabled`|IsAutoAcceptEnabled|boolean| | | | |
|`OptionsIsDeclineEnabled`|IsDeclineEnabled|boolean| | | | |
|`OptionsIsDeclineReasonEnabled`|IsDeclineReasonEnabled|boolean| | | | |
|`OptionsIsDisconnectSoundEnabled`|IsDisconnectSoundEnabled|boolean| | | | |
|`OptionsIsRequestSoundEnabled`|IsRequestSoundEnabled|boolean| | | | |
|`PresenceStatusOnDeclineId`|Service Presence Status ID|reference| |18| | |
|`PresenceStatusOnPushTimeoutId`|Service Presence Status ID|reference| |18| | |
|`SoundLength`|Sound Length (Seconds)|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

