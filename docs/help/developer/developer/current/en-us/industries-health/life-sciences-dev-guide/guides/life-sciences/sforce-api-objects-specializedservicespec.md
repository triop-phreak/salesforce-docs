---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1bc5074f735afd0de3f7c8aacaa7b8a449c730f2df6e902bb647fffa649b4bc
title: SpecializedServiceSpec
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-specializedservicespec.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-specializedservicespec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6867ab0f8bc4c630b408f19f4024db2b5fad53db8faf03950caf0baaf389e36
products:
  - Life Sciences
---

# SpecializedServiceSpec

Represents a catalog of specialized services that can be independently planned for an event — such as presenting an event subject, moderating the event, or preparing material for presentation. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the specialized service is active.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The specialized service offered by an expert.
 **Possible values**:

  - `Gold`
  - `Platinum`
  - `Silver`