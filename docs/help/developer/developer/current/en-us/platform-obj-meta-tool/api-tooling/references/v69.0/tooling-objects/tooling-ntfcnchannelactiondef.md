---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a460b99a8ab2ea57d04be9af000f9bfec724eed5681d59c9ffc78887e883251b
title: NtfcnChannelActionDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-ntfcnchannelactiondef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-ntfcnchannelactiondef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59691d7ae605711bf69bcd59bf02cd0c8394cb1b98185a9d449037b7da01b315
products:
  - Salesforce Platform
---

# NtfcnChannelActionDef

## Version

Introduced in API version 65.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### ManageableState

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the manageable state of the specified component that is contained in a package.
- **Possible values:**
  - **beta** — beta
  - **deleted** — deleted
  - **deprecated** — deprecated
  - **deprecatedEditable** — deprecatedEditable
  - **installed** — installed
  - **installedEditable** — installedEditable
  - **released** — released
  - **unmanaged** — unmanaged

### NtfcnChannelDefId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** NtfcnChannelDef
- **Relationship type:** masterdetail
- **Refers to:** NtfcnChannelDef

### NotificationActionName

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Possible values:**
  - **ViewRecord** — View Record
  - **UpdateRecord** — Update Record
  - **StartAgentforceConversation** — Start Agentforce Conversation
  - **GoToAgentforce** — Go to Agentforce
  - **None** — None

### Label

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update

### TargetType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Possible values:**
  - **Salesforce** — SALESFORCE
  - **Portal** — PORTAL

### TargetReference

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

