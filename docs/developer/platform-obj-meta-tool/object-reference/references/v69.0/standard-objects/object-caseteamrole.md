---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3756b43975b42b258b3733a82a3165f6a9badc2c6b23f565fd4d5f7220c5bde
title: CaseTeamRole
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-caseteamrole.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-caseteamrole.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 982d28ecf9a33cb6f6cac900ef8aef205444c70c77fc6c6260020005b94a0ee0
products:
  - Salesforce Platform
---

# CaseTeamRole

Represents a case team role. Every case team member has a role on a case, such as “Customer Contact” or “Case Manager.”

## Supported Calls

`create()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- As of Spring ’20 and later, only users with read access to the Case object can access this object.

## Fields

### AccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** A value that represents the type of access granted to the target Group for cases.
- **Possible values:**
  - **None** — Private
  - **Read** — Read Only
  - **Edit** — Read/Write

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the case team role.

### PreferencesVisibleInCSP

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Indicates whether or not the case team role is visible to Customer Portal users.

