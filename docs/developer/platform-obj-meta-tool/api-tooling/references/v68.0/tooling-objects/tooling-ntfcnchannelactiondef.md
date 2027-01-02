---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a11091e79527ae2459a22859d70c36ace3c9b6b7d9a6c0d75750727aaa0e3b9
title: NtfcnChannelActionDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-ntfcnchannelactiondef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-ntfcnchannelactiondef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb9b6c8b2ea15743287f2daf90ebfb2643fa478a075f1d188b621a1242d3147a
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

