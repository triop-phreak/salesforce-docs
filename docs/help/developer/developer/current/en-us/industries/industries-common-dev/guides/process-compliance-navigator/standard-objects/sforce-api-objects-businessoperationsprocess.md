---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a41294c2705b0efaee9dedeff6d4468b058506e43817ee975b76bfd83b802dbb
title: BusinessOperationsProcess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/standard-objects/sforce-api-objects-businessoperationsprocess.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-businessoperationsprocess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d162d1af1cdfe3b54af2d09934519fd18e03eb16836972593042de09448d35c9
products:
  - Industry Solutions
---

# BusinessOperationsProcess

Represents the details of the business process in the organization. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApiName

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The unique name of the record in the API.

### Description

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The description of the business operations process.

### Comments

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Notes or observations about the business operations process.

### FunctionalRepresentativeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The team or an individual associated with managing the functional aspects of the business operations process.

  This field is a polymorphic relationship field.

- **Relationship Name**: FunctionalRepresentative
- **Refers To**: Contact, User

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
- **Description**: The name of the business operations process.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the user who created the record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ParentBusOperProcessId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The parent business operations process associated with this business operations process.

  This field is a relationship field.

- **Relationship Name**: ParentBusOperProcess
- **Refers To**: BusinessOperationsProcess

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the status of the business operations process.
- **Possible values**:

  - `Active`
  - `InActive`

### TechnicalRepresentativeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The team or an individual associated with managing the technical aspects of the business operations process.

  This field is a polymorphic relationship field.

- **Relationship Name**: TechnicalRepresentative
- **Refers To**: Contact, User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [BusinessOperationsProcessHistory](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [BusinessOperationsProcessFeed](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [BusinessOperationsProcessOwnerSharingRule](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [BusinessOperationsProcessShare](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
