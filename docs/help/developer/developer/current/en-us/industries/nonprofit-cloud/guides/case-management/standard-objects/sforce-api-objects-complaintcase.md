---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ad1f4abf7914afbedf6c52ecbdc4f8095ffa721f90c46b1903d8bd8b98b8ca1
title: ComplaintCase
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/case-management/standard-objects/sforce-api-objects-complaintcase.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-complaintcase.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf02c4bde7fe06600a365e126445950218b58b46e647b74767644f388d85d112
products:
  - Public Sector
---

# ComplaintCase

Represents the association between a public complaint and its corresponding case. This object is available in API version 52.0 and later.

When a public complaint is raised on the portal, multiple department could be involved and each department can create a case record to track how the complaint is handled. For example, a hazardous chemical complaint can be handled by both the environmental agency and the fire department.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CaseId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The name of the case that is associated with the complaint.

  This is a relationship field.

- **Relationship Name**: Case
- **Relationship Type**: Lookup
- **Refers To**: Case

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
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The ID of the complaint being raised.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the complaint case record owner.

  This is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### PublicComplaintId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The name of the public complaint that is associated to the complaint being raised.

  This is a relationship field.

- **Relationship Name**: PublicComplaint
- **Relationship Type**: Lookup
- **Refers To**: PublicComplaint

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ComplaintCaseFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [ComplaintCaseHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [ComplaintCaseOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [ComplaintCaseShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
