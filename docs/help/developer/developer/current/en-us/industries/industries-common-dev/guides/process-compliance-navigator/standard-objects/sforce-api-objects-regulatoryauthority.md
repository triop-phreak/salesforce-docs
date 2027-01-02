---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 637b25f20acc24c19c749a08aa33d53588864460ca61cd2d88d66bca88b4b6a7
title: RegulatoryAuthority
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/standard-objects/sforce-api-objects-regulatoryauthority.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-regulatoryauthority.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 148ec789a49e31f42336e8bc5f46fe81ec62a5294ede0a05901987a258dc4770
products:
  - Industry Solutions
---

# RegulatoryAuthority

Represents the authority responsible for issuing licenses, permits, and defining the regulatory code. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Comments

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Notes or observations about the regulatory authority.

### Description

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The description of the regulatory authority.

### JurisdictionRegion

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The national, regional, or local geographic area or jurisdiction where the regulatory authority has legal authority.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user viewed this record.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name for the record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the user who created the record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### Resources

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The links to official resources and relevant documents from regulatory authorities that are essential for the effective functioning of regulatory duties."

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the type of the regulatory authority.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [RegulatoryAuthorityFeed](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [RegulatoryAuthorityHistory](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [RegulatoryAuthorityShare](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
