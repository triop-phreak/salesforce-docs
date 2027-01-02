---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ef4358372935db140ecdde08748bdc25c495009299547258c450e2e023c0371
title: GuestBuyerProfile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-guestbuyerprofile.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-guestbuyerprofile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98751d5723d732cee5dff8a112924a6afbe9803db5f332856927412b6b7357e4
products:
  - Salesforce Platform
---
# GuestBuyerProfile

Represents a store's guest buyer profile, which allows unauthenticated buyers to browse the store.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`

Store administrators can create, update, and delete guest buyer profiles.

## Fields

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Detailed description of the profile. Includes information like which store the profile is used in.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the guest buyer profile. Including a reference to the store helps with later identification.

### Domain

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 69.0
- **Description:** The domain whose guest users this profile serves.

