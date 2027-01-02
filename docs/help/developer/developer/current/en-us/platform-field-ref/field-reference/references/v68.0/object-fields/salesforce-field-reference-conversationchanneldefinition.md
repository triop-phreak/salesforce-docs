---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80ff973ebcabc0b84a1773bd2b35728857e28dd2289186568867d2c5f34874ad
title: ConversationChannelDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-conversationchanneldefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-conversationchanneldefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a955631a2697f7295b2271c782d3fa9dbaf95c5d3e2e74993c8e2187cfbbe58
products:
  - Salesforce Platform
---

# ConversationChannelDefinition

Represents a configurable definition of a conversation channel that’s implemented for Interaction Service for Bring Your Own Channel for Messaging and Bring Your Own Channel for CCaaS messaging channels. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ConversationChannelDefinition](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversationchanneldefinition.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CapabilitiesSupportsCustomChannelParameters`|Supports Custom Channel Parameters|boolean| | | | |
|`CapabilitiesSupportsDoubleOptInConsent`|Supports Double Opt-In Consent|boolean| | | | |
|`CapabilitiesSupportsExplicitConsent`|Supports Explicit Consent|boolean| | | | |
|`CapabilitiesSupportsImplicitConsent`|Supports Implicit Consent|boolean| | | | |
|`CapabilitiesSupportsIsoCountryCode`|Supports Iso Country Code|boolean| | | | |
|`CapabilitiesSupportsKeywords`|Supports Keywords|boolean| | | | |
|`ConnectedAppOauthLink`|Connected App Oauth Link|string| |255| | |
|`ConnectedAppType`|Connected App Type|picklist| |255| | |
|`ConsentOwner`|Consent Owner|picklist| |255| | |
|`ConversationVendorInfoId`|Conversation Vendor Information ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomEventPayloadField`|Custom Field Definition ID|picklist| |255| | |
|`CustomEventTypeField`|Custom Field Definition ID|picklist| |255| | |
|`CustomIconId`|Static Resource ID|reference| |18| | |
|`CustomPlatformEvent`|Custom Object Definition ID|picklist| |255| | |
|`CustomerConnectedAppOauthLink`|Customer Connected App Oauth Link|string| |255| | |
|`DeveloperName`|Developer Name|string| |80| | |
|`EventCapabilitiesIsInboundAcknwOptionExposed`|Partner enabled BYO Inbound Acknowledgements|boolean| | | | |
|`EventCapabilitiesIsProgressIndicatorOptExposed`|Partner enabled Bot Progress Indicator|boolean| | | | |
|`EventCapabilitiesIsRoutingWorkResultSupported`|Partner enabled Routing work result events|boolean| | | | |
|`EventCapabilitiesIsTypingIndicatorOptionHidden`|Partner disabled BYO Typing Indicators|boolean| | | | |
|`Id`|Conversation Channel Definition ID|id| |18| | |
|`IsConferenceSupported`|Is Conference Supported|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`MaxParticipantsForCnfrOverride`|Maximum Allowed Participants For Conference Override|int|9| | | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`RoutingOwner`|Routing Owner|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

