---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3d3df9a74b2a652b2ea109b2f9f73358d8d31b97636518000927ce696513cd9
title: OrgSnapshot
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-orgsnapshot.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orgsnapshot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84248abb2c6f6fd89018ef52b6969c79f3f99ceec90e90ec0a46aee06876d3f3
products:
  - Salesforce Platform
---
# OrgSnapshot

Represents a snapshot of a scratch org. Snapshots capture the state of a scratch org so that you can use it to quickly spin up new scratch orgs using its configuration.

## Version

Introduced in API version 44.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- A snapshot must belong to the Dev Hub org that you’re using to create the scratch org. You must enable the scratch org snapshot feature in your Dev Hub org using Setup.

## Fields

### Content

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Reserved for future use.

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** A free-form text field (maximum 255 characters) for you to enter a description of this scratch org snapshot.

### Error

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Reserved for future use.

### ExpirationDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Date when the scratch org snapshot expires.

### Provider

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** For internal use only.

### ProviderSnapshot

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** For internal use only.

### ProviderSnapshotVersion

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 59.0
- **Description:** For internal use only.

### SnapshotName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the scratch org snapshot. This field value is unique within your org.

### SourceOrg

- **Type:** string
- **Properties:** Create, Filter, Group, Sort
- **Description:** The org ID of the scratch org that the snapshot was created from.

### Status

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Status of the snapshot.

The default value is `New`.
- **Possible values:**
  - **Active** — Active — The snapshot is created and can be used to create scratch orgs.
  - **Error** — Error — The snapshot couldn’t be created.
  - **Expired** — Expired — The snapshot has expired.
  - **In Progress** — In Progress — The snapshot is in the process of being created.
  - **New** — New (default) — The snapshot creation request has been received.
- **Default value:** New

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [OrgSnapshotFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [OrgSnapshotHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [OrgSnapshotShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

