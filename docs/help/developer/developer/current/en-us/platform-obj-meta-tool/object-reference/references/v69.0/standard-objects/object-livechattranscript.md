---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 768ed4d6fd03244e77ec37403ddd1766f90e85d1356977d2cb2b3e07988eb0b6
title: LiveChatTranscript
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-livechattranscript.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechattranscript.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9c886408d18d278a98d5d385ddf391d504985edbc131af0a3324f228c9c55b6
products:
  - Salesforce Platform
---
# LiveChatTranscript

This object is automatically created for each Live Agent chat session and stores information about the session.

## Version

Introduced in API version 23.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Abandoned

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 30.0
- **Description:** The amount of time in seconds an incoming chat request remained unanswered by an agent before the chat was disconnected by the customer.

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the account associated with the chat transcript.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### AverageResponseTimeOperator

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The agent’s average response time (in seconds) to chat messages from the visitor.

### AverageResponseTimeVisitor

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The visitor’s average response time (in seconds) to chat messages from the agent.

### Body

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The contents of the chat.

### Browser

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The browser the visitor used for the chat.

### BrowserLanguage

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The language of the visitor’s browser.

### CaseId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the case associated with the chat transcript.
- **Relationship name:** Case
- **Relationship type:** relationship
- **Refers to:** [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html)

### ChatDuration

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 30.0
- **Description:** The total duration of the chat in seconds.

### ChatKey

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort
- **Introduced:** API version 25.0
- **Description:** The session ID of the chat before it is persisted. `ChatKey` can be used with advanced integrations in the Salesforce console.

### ContactId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the contact associated with the chat transcript.
- **Relationship name:** Contact
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### EndTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The time the chat ended.

### EndedBy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The way the chat was ended: by the operator, the visitor, or the system.

### IpAddress

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The auto-populated visitor’s IP address. Do not edit. Create a custom field if you need an IP address field for your use case.

### IsChatbotSession

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 45.0
- **Description:** Whether the visitor is chatting with a chatbot (`true`) or not (`false`).
- **Default value:** false

### LeadId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the lead associated with the chat transcript.
- **Relationship name:** Lead
- **Relationship type:** relationship
- **Refers to:** [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html)

### LiveChatButtonId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the LiveChatButton the chat session originated from.
- **Relationship name:** LiveChatButton
- **Relationship type:** relationship
- **Refers to:** [LiveChatButton](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechatbutton.html)

### LiveChatDeploymentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the LiveChatDeployment the chat session originated from.
- **Relationship name:** LiveChatDeployment
- **Relationship type:** relationship
- **Refers to:** [LiveChatDeployment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechatdeployment.html)

### LiveChatVisitorId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the visitor associated with the chat transcript.
- **Relationship name:** LiveChatVisitor
- **Relationship type:** relationship
- **Refers to:** [LiveChatVisitor](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechatvisitor.html)

### Location

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The auto-populated best-guess approximation of the visitor’s location. Do not edit.

### MaxResponseTimeOperator

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 30.0
- **Description:** The maximum time in seconds it took an agent to respond to a chat visitor’s message.

### MaxResponseTimeVisitor

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 30.0
- **Description:** The maximum time in seconds it took a customer to respond to an agent’s message.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the transcript.

### OperatorMessageCount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of messages sent by one or more agents during the chat.

### Platform

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The visitor’s operating system platform.

### ReferrerUri

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The auto-populated URI where the chat request originated. Do not edit.

### RequestTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The time the visitor requested the chat.

### ScreenResolution

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The visitor’s screen resolution.

### SkillId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The auto-populated record ID of the primary Skill associated with the LiveChatButton the chat session originated from. Do not edit. To associate multiple skills with a LiveChatTranscript, use LiveChatTranscriptSkill junction objects.
- **Relationship name:** Skill
- **Relationship type:** relationship
- **Refers to:** [Skill](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-skill.html)

### StartTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The time the chat started.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The final status of the chat: completed, missed, or blocked.

### SupervisorTranscriptBody

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 28.0
- **Description:** The text body of the supervisor’s chat transcript.

### UserAgent

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The visitor’s user agent string.

### VisitorMessageCount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of messages sent by the visitor during the chat.

### VisitorNetwork

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 37.0
- **Description:** The network or service provider the chat visitor used for the chat.

### WaitTime

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 30.0
- **Description:** The total amount of time in seconds a chat request was waiting to be accepted by an agent.

## Usage

Use this object to query and manage live chat transcripts.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [LiveChatTranscriptChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 44.0.

- [LiveChatTranscriptFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md): Introduced in API version 47.0.

- [LiveChatTranscriptHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [LiveChatTranscriptOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md): Introduced in API version 29.0.

- [LiveChatTranscriptShare](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechattranscriptshare.md)

