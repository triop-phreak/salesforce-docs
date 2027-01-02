---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d35e6508c2d020245d6e6b4c055e7c1f50ad77a7141e74dc264212e20c4bdd5
title: MessagingLink
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-messaginglink.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messaginglink.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23300680efcf2ea68c54f64650a9da25cf052f10a24eb50721ac3a04c40d75d8
products:
  - Salesforce Platform
---
# MessagingLink

Represents the link between a Messaging Channel and where it's shared.

## Version

Introduced in API version 40.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### EntityType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Possible values are: Account Case Contact CustomEntityDefinition —Custom Object Definition Lead Opportunity
- **Possible values:**
  - **Account** — Account
  - **Case** — Case
  - **Contact** — Contact
  - **CustomEntityDefinition** — CustomEntityDefinition — Custom Object Definition
  - **Lead** — Lead
  - **Opportunity** — Opportunity

### MessagingChannelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The channel being shared. This is a relationship field.
- **Relationship name:** MessagingChannel
- **Relationship type:** masterdetail
- **Refers to:** [MessagingChannel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingchannel.html)

### ShouldAttemptAutoLink

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** No longer in use. Indicated that an incoming messaging session was auto-linked to a Salesforce contact or account based on information such as a phone number.

### ShouldPromptCreate

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** No longer in use. Indicated that a contact or account was created for the messaging user if none existed.

