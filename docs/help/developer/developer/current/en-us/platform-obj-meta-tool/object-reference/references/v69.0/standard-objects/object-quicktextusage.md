---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd56b7f65a527db42d00ff098489fe92f26fb17df1d84d2465af58b886bed718
title: QuickTextUsage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-quicktextusage.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quicktextusage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f86775f1585aed17ae1f189f1829d94a8d6a727ecbb24e8f0e139e4cad3298af
products:
  - Salesforce Platform
---
# QuickTextUsage

Represents the usage of quick text on a record, including which quick text was used, who used it, and how they used it.

## Version

Introduced in API version 46.0.

This object is available in API version 47.0 and later.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is always read-only.

## Fields

### AppContext

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 46.0
- **Description:** Context in which the quick text was used.
- **Possible values:**
  - **Aloha** — Aloha — Salesforce Classic
  - **Lightning** — Lightning — Lightning Experience
  - **Unknown** — Unknown

### Channel

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 46.0
- **Description:** The channel in which the quick text was used.
- **Possible values:**
  - **Email** — Email
  - **Event** — Event
  - **Generic** — Generic
  - **Internal** — Internal
  - **Knowledge** — Knowledge
  - **Live Agent** — Live Agent
  - **Messaging** — Messaging
  - **Phone** — Phone
  - **Portal** — Portal
  - **Social** — Social
  - **Task** — Task

### FolderId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 46.0
- **Description:** ID of the folder containing the quick text at the time it was used.

This is a relationship field.
- **Relationship name:** Folder
- **Relationship type:** relationship
- **Refers to:** [Folder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-folder.html)

### LaunchSource

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 46.0
- **Description:** How the user started the quick text.
- **Possible values:**
  - **Floater** — Floater
  - **Keyboard shortcut** — Keyboard shortcut
  - **Macro** — Macro
  - **Toolbar** — Toolbar

### LoggedTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 46.0
- **Description:** The time when the quick text was used.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Name of the quick text.

### QuickTextId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 46.0
- **Description:** ID of the quick text.

This is a relationship field.
- **Relationship name:** QuickText
- **Relationship type:** relationship
- **Refers to:** [QuickText](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quicktext.html)

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 46.0
- **Description:** ID of the user that used the quick text.

This is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [QuickTextUsageChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

- [QuickTextUsageOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [QuickTextUsageShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

