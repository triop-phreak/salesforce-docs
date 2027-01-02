---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b863c9a27807e0fdf339ccfc107b33fd1485aa3031594cf2abf910563bf9a2dd
title: MessagingChannel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-messagingchannel.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-messagingchannel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5a920c672527ad8b4930f8cecde76ec44272194a5b91971d149de87f7ff98c2
products:
  - Salesforce Platform
---

# MessagingChannel

Represents a communication channel that an end user can use to send a message to an agent. A communication channel can be an SMS number, a Facebook page, or another supported messaging channel. This object is available in API version 40.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MessagingChannel](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_messagingchannel.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BusinessHoursId`|Business Hours ID|reference| |18| | |
|`ChannelAddressIdentifier`|Channel Address Identifier|string| |36| | |
|`ChannelDefinitionId`|Conversation Channel Definition ID|reference| |18| | |
|`ConsentType`|Consent Type|picklist| |255| | |
|`ConversationEndResponse`|End Conversation|textarea| |65536| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DefaultApplication`|Default Application|picklist| |255| | |
|`DefaultResponse`|Default Response Text|textarea| |4096| | |
|`Description`|Description|textarea| |65536| | |
|`DeveloperName`|Developer Name|string| |80| | |
|`DoubleOptInPrompt`|Double Opt-In Prompt|textarea| |65536| | |
|`EngagedResponse`|Start Conversation|textarea| |65536| | |
|`FallbackQueueId`|Queue ID|reference| |18| | |
|`Id`|Messaging Channel ID|id| |18| | |
|`InitialResponse`|Conversation Acknowledgement|textarea| |65536| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsLinkedRecordOpenedAsSubTab`|Open linked record as a subtab within the Messaging Session|boolean| | | | |
|`IsRequireDoubleOptIn`|Require Double Opt-In?|boolean| | | | |
|`IsRestrictedToBusinessHours`|Is Restricted to Business Hours|boolean| | | | |
|`IsoCountryCode`|ISO Country Code|string| |2| | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Modified On|datetime| | | | |
|`LinkingPreference`|Select record type to link|picklist| |255| | |
|`MasterLabel`|Channel Name|string| |80| | |
|`MessageType`|Type|picklist| |255| | |
|`MessagingPlatformKey`|Messaging Platform Key|string| |150| | |
|`OfflineAgentsResponse`|Offline Agents Response|textarea| |65536| | |
|`OptInPrompt`|Opt-In Prompt|textarea| |65536| | |
|`OutsideBusinessHoursResponse`|Outside Business Hours Response|textarea| |65536| | |
|`PlatformType`|Platform Type|picklist| |255| | |
|`RoutingConfigurationId`|Routing Configuration ID|reference| |18| | |
|`RoutingType`|Routing Type|picklist| |255| | |
|`SessionHandlerId`|Routing Type ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetQueueId`|Queue ID|reference| |18| | |

