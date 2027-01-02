---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b2ffc20751599d8b195da9c404d9d0b50c8ed00f9a9b2ecede7fc4d4104e057
title: GuestBuyerProfile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-guestbuyerprofile.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-guestbuyerprofile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3086bb44088e9376acb41e4a533007b4320c8c8164f95e6a649d55d7f6f90f32
products:
  - Salesforce Platform
---
# GuestBuyerProfile

Represents a store's guest buyer profile, which allows unauthenticated buyers to browse the store.

## Version

Introduced in API version 51.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Fields

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Detailed description of the profile. Includes information like which store the profile is used in.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the guest buyer profile. Including a reference to the store helps with later identification.

