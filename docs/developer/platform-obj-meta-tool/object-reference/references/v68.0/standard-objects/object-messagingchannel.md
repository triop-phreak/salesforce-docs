---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81ed4874ef2d0ab56f9039ac5b001d2f29b1df24af3ae0b6283cf497e1634716
title: MessagingChannel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-messagingchannel.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingchannel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bae843cc1286e578f906e137a2443eefe401456286f16f48912e0b8a473f608f
products:
  - Salesforce Platform
---
# MessagingChannel

Represents a communication channel that an end user can use to send a message to an agent. A communication channel can be an SMS number, a Facebook page, or another supported messaging channel.

## Version

Introduced in API version 40.0.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### BusinessHoursId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The operating hours for your business, when agents are available. Available only in orgs that use Einstein Bots.

This is a relationship field.
- **Relationship name:** BusinessHours
- **Relationship type:** relationship
- **Refers to:** [BusinessHours](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-businesshours.html)

### ChannelAddressIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** A UUID that identifies a deployed messaging channel. This identifier is unique across orgs, so a channel with the same MessagingPlatformKey in a sandbox and production will have a different ChannelAddressIdentifier for each.

### ChannelDefinitionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 58.0
- **Description:** The associated conversation channel definition, which is used only in Bring Your Own Channel for Messaging and Bring Your Own Channel for CCaaS.

This field is a relationship field.
- **Relationship name:** ChannelDefinition
- **Relationship type:** relationship
- **Refers to:** [ConversationChannelDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-conversationchanneldefinition.html)

### ChannelLineId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Relationship name:** ChannelLine
- **Relationship type:** relationship
- **Refers to:** CommunicationChannelLine

### ConsentType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 48.0
- **Description:** The type of consent, or opt-in, that is required to message users on this channel. The property `defaultedOnCreate` has been removed in API version 51.0 and later. Now the consent type is defaulted to `ImplicitOptIn` when the consent type isn’t set on create only for channels that support consents.
- **Possible values:**
  - **DoubleOptIn** — DoubleOptIn
  - **ExplicitOptIn** — ExplicitOptIn
  - **ImplicitOptIn** — ImplicitOptIn

### ConversationEndResponse

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Automated response to the customer when the agent ends the conversation. (Optional)

### DefaultApplication

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 68.0
- **Description:** Specifies which application should handle an inbound message on this channel when no routing handler matches it.
- **Possible values:**
  - **DefaultResponse** — DefaultResponse — Default Response
  - **DigitalEngagement** — DigitalEngagement — Digital Engagement
  - **IgnoreMessage** — IgnoreMessage — Ignore Message
  - **MarketingCloudEngagement** — MarketingCloudEngagement — Marketing Cloud Engagement

### DefaultResponse

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 66.0
- **Description:** Message sent to the customer when a customer initiates a conversation.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Reserved for future use.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The developer name for the messaging channel. This value is a concatenation of the messaging platform key and the message type.

### DoubleOptInPrompt

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 48.0
- **Description:** Automated response to the end user to prompt them to doubly opt in to receiving messages.

### EngagedResponse

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Automated response to the customer when the conversation is accepted by the agent. (Optional)

### FallbackQueueId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 52.0
- **Relationship name:** FallbackQueue
- **Relationship type:** relationship
- **Refers to:** Queue

### InitialResponse

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** First automated response to the customer for a new conversation. (Optional)

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether a channel is active and can receive messages.

### IsAuthenticated

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 44.0
- **Description:** Indicates whether a user is authenticated to a voice assistant. The org permission Live Message Voice is required to access and update this field.

### IsLinkedRecordOpenedAsSubTab

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 43.0

### IsRequireDoubleOptIn

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 48.0
- **Description:** Indicates whether double opt-in is required (`true`) or not (`false`) for this Messaging channel.

### IsRestrictedToBusinessHours

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Reserved for future use.

### IsoCountryCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 44.0
- **Description:** Two-letter ISO 3166-1 alpha-2 code for the country that the phone number is associated with. For example, the code for United States is `US`. This field is required for Text channels. If unspecified for a Text channel, the value defaults to `US`.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Reserved for future use.

### LinkingPreference

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 43.0

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Unique name for the `MessagingChannel`.

### MessageType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Type of message.
- **Possible values:**
  - **AppleBusinessChat** — AppleBusinessChat — Represents Apple Messages for Business.
  - **Custom** — Custom — Represents Bring Your Own Channel for Messaging or Bring Your Own Channel for CCaaS. Available in API version 58.0 and later.
  - **EmbeddedMessaging** — EmbeddedMessaging — Represents Enhanced Chat. Available in API version 50.0 and later.
  - **Email** — Email
  - **Facebook** — Facebook
  - **MsCopilot** — MsCopilot
  - **Phone** — Phone
  - **PSTNVoice** — PSTNVoice — Represents an Agentforce Voice channel that uses PSTN. Available in API version 65.0 and later.
  - **Rcs** — Rcs
  - **SIPVoice** — SIPVoice — Represents an Agentforce Voice channel that uses SIP. Available in API version 65.0 and later.
  - **Text** — Text
  - **Voice** — Voice
  - **WhatsApp** — WhatsApp

### MessagingPlatformKey

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Unique key for a channel that the end user can message or call based on the MessageType.

- In PSTNVoice, SMS, WhatsApp, and LINE channels, the platform key is the phone number associated with this channel.
- In Facebook Messenger channels, the platform key is the Facebook page ID associated with this channel.
- In Apple Messages for Business channels, the platform key is the Apple Messages identifier.
- In Enhanced Chat, the platform key is identical to the Channel Address Identifier.

### OfflineAgentsResponse

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Reserved for future use.

### OptInPrompt

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 48.0
- **Description:** Automated response to the end user to prompt them to explicitly opt in to receiving messages. Available in API version 49.0 and earlier.

### OutsideBusinessHoursResponse

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Reserved for future use.

### PlatformType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 55.0
- **Description:** Indicates whether the channel is `Standard` or `Enhanced`.

When a standard SMS or Facebook Messenger channel is upgraded, the PlatformType changes from `Standard` to `Enhanced`. When a standard WhatsApp channel is upgraded, the original channel’s PlatformType remains `Standard` and a new channel is created with a PlatformType of `Enhanced`.

Enhanced Chat channels have a PlatformType of `Enhanced`.

### RoutingConfigurationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 45.0
- **Description:** Specifies which Omni-Channel routing configuration to use. This field is required when `RoutingType` is `OmniSkills`. To learn more, see [Create Routing Configurations](https://help.salesforce.com/articleView?id=service_presence_create_routing_configuration.htm).
- **Relationship name:** RoutingConfiguration
- **Relationship type:** relationship
- **Refers to:** [QueueRoutingConfig](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-queueroutingconfig.html)

### RoutingType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 45.0
- **Description:** Type used to support Omni-Channel’s different routing methods. When this value isn’t set, `OmniQueue` is used.
- **Possible values:**
  - **OmniQueue** — OmniQueue
  - **OmniSkills** — OmniSkills

### SessionHandlerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 51.0
- **Description:** The queue or Omni-Channel flow that the channel's messaging sessions are routed to.
- **Relationship name:** SessionHandler
- **Relationship type:** polymorphic
- **Refers to:** AgenticCtxtDecorDefinition, [AiAgent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aiagent.html), [BotDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-botdefinition.html), FlowDefinition, Queue, [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### TargetQueueId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Queue in which incoming conversations are placed while waiting for an agent to accept.

This is a relationship field.
- **Relationship name:** TargetQueue
- **Relationship type:** relationship
- **Refers to:** Queue

## Usage

While third-party messaging channels can be created via Apex, we recommend creating channels via the Messaging Settings page in Setup. Channels created via Apex may not work and can't be deleted.

In enhanced WhatsApp, Facebook Messenger, Apple Messages for Business, and LINE channels, the flow of a channel's messaging traffic is controlled by an associated MessagingChannelUsage record. The MessagingChannelUsage determines whether the channel is active or deactivated.

