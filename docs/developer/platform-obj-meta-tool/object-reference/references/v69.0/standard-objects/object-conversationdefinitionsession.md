---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65a503bc7ee964ec3ac0518f90af696149ce6816a1296112ed4cc7cb2431be9b
title: ConversationDefinitionSession
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-conversationdefinitionsession.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-conversationdefinitionsession.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e589e7042da700f95f32a054717d2506d8b2aa6b0a1bfc4f07005c969900296
products:
  - Salesforce Platform
---

# ConversationDefinitionSession

Represents a session associated with a conversation definition. It captures details, such as the channel type, integration name and type, session start time, duration, status, and end type, as well as transfer information, language, mode, error log presence, and engagement outcome.

## Version

Introduced in API version 49.0.

## Supported Calls

`delete()`, `describeSObjects()`, `retrieve()`

## Fields

### ChannelType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 46.0
- **Description:** Categorizes the communication channel through which the conversation session was conducted.

### ConversationDefinitionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Reference to BotVersion, which can be used for linking to BotDefinition, if necessary.
- **Relationship name:** ConversationDefinition
- **Relationship type:** polymorphic
- **Refers to:** [BotVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-botversion.html), FtestFirstTopLevel

### ExternalSessionKey

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Introduced:** API version 64.0
- **Description:** Unique identifier assigned by an external system to associate this conversation session with a record outside of Salesforce.

### HasErrorLogs

- **Type:** boolean
- **Properties:** Defaulted on create
- **Introduced:** API version 52.0
- **Description:** Indicates whether one or more error log entries are associated with this conversation session.

### Hour

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 58.0
- **Description:** Represents the hour of the day during which the conversation session occurred.

### IntegrationName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** Name of the integration associated with this conversation session.

### IntegrationType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 53.0
- **Description:** Categorizes the type of integration used for this conversation session.

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The combined language and locale ISO code, which controls the language of the Conversation Definition Session.

### Mode

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 55.0
- **Description:** Categorizes the operational mode in which the conversation session ran.

### SessionDuration

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 46.0
- **Description:** The duration in seconds of the interaction with the bot (time elapsed between the first and last interaction with the bot)

### SessionEndType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 46.0
- **Description:** Categorizes how the conversation session was ended, such as by the user, the bot, or a system event.

### SessionStartTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 46.0
- **Description:** The date and time at which the conversation session began.

### SessionStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 46.0
- **Description:** Represents the current or final status of the conversation session in its lifecycle.

### SessionTransferResult

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 46.0
- **Description:** Categorizes the outcome of a transfer that occurred during the conversation session.

### SessionTransferTargetType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 50.0
- **Description:** Categorizes the type of target to which the conversation session was transferred, such as a queue or an agent.

### SessionTransferType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 46.0
- **Description:** Categorizes the method or reason by which the conversation session was transferred.

### WasSessionEngaged

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 54.0
- **Description:** Indicates whether the conversation session had meaningful engagement, such as a user interaction or agent response, during its duration.

