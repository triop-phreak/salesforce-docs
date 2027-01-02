---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b03108bae59decb6f7ef692f2803f83a6f8e9752c369d7aaf35d451b7188a683
title: BranchUnitRelatedRecord
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-branchunitrelatedrecord.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-branchunitrelatedrecord.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12785ce2d8855124b600c401ad86d62bd359ba46f783e9971ea5921d6e31540d
products:
  - Financial Services
---

# BranchUnitRelatedRecord

Represents a record such as a case or account that is associated with or attributed to a branch unit. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of a customer account associated with the related record.

### BranchUnitId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the branch unit that's associated with the related record.

### BusinessUnitMemberId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the business unit member who was active at the branch when this association was made.

### Comment

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Comments about the relationship between the related record and the branch.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date when a user referenced this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date when a user viewed this record.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the branch unit related record association.

### Reason

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies a reason or rationale for associating the record with the branch.

### RelatedObjectName

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: The object name or record type of the related record.
- **Possible values**:

  - `Account`
  - `Case`
  - `Lead` (Lead and Referral)
  - `Opportunity`
  - `Contact`
  - `InteractionSummary`

### RelatedRecordAssocCriteriaId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of the association criteria that triggered the creation of this record.

### RelatedRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of the related record.
