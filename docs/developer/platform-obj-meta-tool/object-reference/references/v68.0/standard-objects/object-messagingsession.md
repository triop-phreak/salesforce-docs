---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: faf3fee6fd302b23e03d51e099abcdcc3f35cba3a842c1bcd65824a134664a7d
title: MessagingSession
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-messagingsession.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingsession.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e402d8c14501268c2ee8e7c2431d98e6b4d0ff67fbc23c0b40c529198b85cb4
products:
  - Salesforce Platform
---
# MessagingSession

Represents a session on a Messaging channel.

## Version

Introduced in API version 40.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AcceptTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The time when an agent accepts an incoming Messaging session.

### AgentMessageCount

- **Type:** int
- **Properties:** Nillable
- **Introduced:** API version 45.0
- **Description:** The number of messages sent by the agent during the session.

### AgentType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 44.0
- **Description:** The type of agent that is assigned to the Messaging session.
- **Possible values:**
  - **Agent** — Agent
  - **Bot** — Bot
  - **BotToAgent** — BotToAgent — Bot & Agent
  - **System** — System — Used for triggered outbound messages

### CampaignId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The ID of the related campaign.

This field is a relationship field.
- **Relationship name:** Campaign
- **Relationship type:** relationship
- **Refers to:** [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html)

### CaseId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the case associated with this Messaging session.
- **Relationship name:** Case
- **Relationship type:** relationship
- **Refers to:** [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html)

### ChannelEndUserFormula

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Introduced:** API version 44.0
- **Description:** A concatenation of the Messaging channel and Messaging user.

### ChannelGroup

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 46.0

### ChannelIntent

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 46.0

### ChannelKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 43.0
- **Description:** The unique identifier for the associated Messaging channel.

### ChannelLocale

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 46.0
- **Description:** The locale of the associated Messaging channel.

### ChannelName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 43.0
- **Description:** The name of the associated Messaging channel.

### ChannelType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 43.0
- **Description:** The type of the associated Messaging channel.
- **Possible values:**
  - **Alexa** — Alexa
  - **AppleBusinessChat** — AppleBusinessChat — Represents Apple Messages for Business.
  - **Email** — Email
  - **EmbeddedMessaging** — EmbeddedMessaging — Available in API version 55.0 and later.
  - **Facebook** — Facebook
  - **GoogleHome** — GoogleHome
  - **Line** — Line
  - **Omega** — Omega
  - **Phone** — Phone
  - **Text** — Text
  - **Voice** — Voice
  - **WeChat** — WeChat
  - **WebChat** — WebChat
  - **WhatsApp** — WhatsApp

### ConversationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 47.0
- **Description:** The ID of the related conversation.

This field is a relationship field.
- **Relationship name:** Conversation
- **Relationship type:** relationship
- **Refers to:** [Conversation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-conversation.html)

### EndTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** The time when the Messaging session ended.

### EndUserAccountId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 43.0
- **Description:** The ID of the end user's account record.

This is a relationship field.
- **Relationship name:** EndUserAccount
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### EndUserContactId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 43.0
- **Description:** The ID of the end user's contact record.

This is a relationship field.
- **Relationship name:** EndUserContact
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### EndUserLanguage

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 61.0
- **Description:** The preferred language of the messaging user who participated in the messaging session.

### EndUserMessageCount

- **Type:** int
- **Properties:** Nillable
- **Introduced:** API version 45.0
- **Description:** The number of messages sent by the Messaging end user.

### EndedByType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 61.0
- **Description:** Who or what ended the enhanced messaging session.
- **Possible values:**
  - **Agent** — Agent
  - **Bot** — Bot
  - **EndUser** — EndUser
  - **System** — System

### LeadId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the Lead associated with this Messaging session.
- **Relationship name:** Lead
- **Relationship type:** relationship
- **Refers to:** [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html)

### MessagingChannelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the Messaging channel associated with this Messaging session.

This is a relationship field.
- **Relationship name:** MessagingChannel
- **Relationship type:** relationship
- **Refers to:** [MessagingChannel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingchannel.html)

### MessagingEndUserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the Messaging end user associated with this Messaging session.

This is a relationship field.
- **Relationship name:** MessagingEndUser
- **Relationship type:** relationship
- **Refers to:** [MessagingEndUser](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingenduser.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of this Messaging session.

### OpportunityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the opportunity record associated with this Messaging session.
- **Relationship name:** Opportunity
- **Relationship type:** relationship
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

### Origin

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 43.0
- **Description:** The origin of this Messaging session. Messaging sessions can’t be created using Apex code. They can be created only through customer initiation or by using Process Builder, flows, or the Start Conversation action.
- **Possible values:**
  - **AgentInitiated** — AgentInitiated
  - **ConversationClose** — ConversationClose — Messaging user deleted the conversation in Apple Messages
  - **ConversationControlLost** — ConversationControlLost — Third-party bot resumes control from Salesforce bot or agent
  - **Help** — Help
  - **InboundInitiated** — InboundInitiated
  - **OptIn** — OptIn — Opt In Status Change
  - **OptOut** — OptOut — Opt Out Status Change
  - **TriggeredOutbound** — TriggeredOutbound

### PreviewDetails

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 43.0
- **Description:** The preview shown to an agent for this Messaging session.

### SessionKey

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 44.0
- **Description:** The identifier for the Messaging session.

### StartTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** The time when the Messaging session started.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The status of the Messaging session. To learn more about these statuses, see [Lifecycle of a Messaging Session](https://help.salesforce.com/s/articleView?id=service.messaging_life_cycle.htm&type=5) in Salesforce Help.
- **Possible values:**
  - **New** — New
  - **Active** — Active
  - **Consent** — Consent
  - **Waiting** — Waiting
  - **Paused** — Paused
  - **Inactive** — Inactive
  - **Ended** — Ended
  - **Error** — Error

### SuspendedByType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 67.0

### TargetUserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 46.0
- **Description:** The ID of the target user associated with this Messaging session.

This is a relationship field.
- **Relationship name:** TargetUser
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

To monitor messaging session activity, report on the MessagingSession and [MessagingSessionMetrics](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingsessionmetrics.md) objects. MessagingSessionMetrics captures metrics about a messaging session, such as agent and end user response time. See [Report on Messaging Activity in Service Cloud](https://help.salesforce.com/s/articleView?id=service.messaging_reporting.htm&type=5).

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [MessagingSessionChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

- [MessagingSessionFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [MessagingSessionHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [MessagingSessionOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [MessagingSessionShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

