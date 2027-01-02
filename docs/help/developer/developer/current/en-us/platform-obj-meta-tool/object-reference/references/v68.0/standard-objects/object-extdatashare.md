---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 976e58de85169559e6aae9b3a6295721fe704b86fc289f0dccd06e3d07ebc1e0
title: ExtDataShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-extdatashare.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extdatashare.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53f3f4a5c4c9cb8538313ff0d0deac5cd54f7991484cab8c52ba5023205b44ed
products:
  - Salesforce Platform
---
# ExtDataShare

Represents a data share, which is a collection of Data Cloud objects that can be shared with other Data Cloud orgs or third-party partners.

## Version

Introduced in API version 55.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DataShareConsentFormStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 64.0

### DataShareDefinitionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Introduced:** API version 55.0
- **Relationship name:** DataShareDefinition
- **Relationship type:** relationship
- **Refers to:** ExtDataShareDefinition

### DataShareStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort

### DataShareType

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of data share, indicating the direction of data flow. If `Outbound`, the data share was created on this Data Cloud org and is shared to third-party partners or with another Data Cloud org. If `Inbound`, the data share comes from another Data Cloud org and is shared to this Data Cloud org.

The default value is `Outbound`.
- **Possible values:**
  - **Inbound** — Inbound
  - **Outbound** — Outbound (default)
- **Default value:** Outbound

### DataSpaceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the data space under which the data share was created.

This field is a relationship field.
- **Relationship name:** DataSpace
- **Relationship type:** relationship
- **Refers to:** DataSpace

### InboundDataShareName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 63.0
- **Description:** The name of the data share in the source Data Cloud org.

### InboundDataShareOrgIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 63.0
- **Description:** The ID of the source Data Cloud org that shared a data share with the target org.

### LastDataChangeStatusDateTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort

### LastDataChangeStatusErrorCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the data share.

### ObjectCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 56.0
- **Description:** The number of Data Cloud objects added to this data share.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ExtDataShareChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [ExtDataShareFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ExtDataShareHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ExtDataShareOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [ExtDataShareShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

