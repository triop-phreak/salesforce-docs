---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa364f6ffe1826f8b8c00dad1694f58bb4f4f6ce794cfa8aadd65cc825fabdc7
title: ApplicantApplicantRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-applicantapplicantrelation.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-applicantapplicantrelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7985d33443894997fbfc6aa582136fe60918cc8b6fee6177dbf8a7b1a901fd8
products:
  - Financial Services
---

# ApplicantApplicantRelation

Represents the relationship between applicants, where an applicant can be either a business entity or an individual. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApplicantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Represents information about a group that is applying.

  This field is a relationship field.

- **Relationship Name**: Applicant
- **Relationship Type**: Lookup
- **Refers To**: Applicant

### ApplicantRole

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies how the applicant organization is associated with the related applicant.
- **Possible values**:

  - `Parent`
  - `Subsidiary`

### DecisionMakingAuthorityType

- **Type**: multipicklist
- **Properties**: Create, Filter, Nillable, Restricted picklist, Update
- **Description**: Specifies the type of the decision-making authority.
- **Possible values**:

  - `Authorized Signatory`
  - `Board Member`
  - `Senior Managing Official`

### DeclarationType

- **Type**: multipicklist
- **Properties**: Create, Filter, Nillable, Restricted picklist, Update
- **Description**: Specifies the formal manner or approach used to officially state the stakeholder's role or position.
- **Possible values**:

  - `Official Register`
  - `Primary Research`
  - `Self declaration`
  - `Third Party`
  - `Verified`

### IsDecisionMakingAuthority

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the stakeholder is a decision-making authority (true) or not (false).
- **Default value**: `false`

### IsShareholder

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the stakeholder is a shareholder (true) or not (false).
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: Auto-number identifier for the relationship.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the user who created the relationship record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### RecordTypeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: ID of the record type associated with the relationship.

  This field is a relationship field.

- **Relationship Name**: RecordType
- **Relationship Type**: Lookup
- **Refers To**: RecordType

### RelatedApplicantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The individual or group that's associated with the applicant.

  This field is a relationship field.

- **Relationship Name**: RelatedApplicant
- **Relationship Type**: Lookup
- **Refers To**: Applicant

### RelatedApplicantRole

- **Type**: multipicklist
- **Properties**: Create, Filter, Nillable, Restricted picklist, Update
- **Description**: Specifies how the related applicant is associated with the applicant organization.
- **Possible values**:

  - `Subsidiary`
  - `Parent`
  - `CEO`
  - `CFO`

### ShareholderHierarchyLevel

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the hierarchical level between the account and the intermediate shareholder. The shareholder hierarchy level is applicable only to an intermediate share holder.

### ShareholderHierarchyRole

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the shareholder's ownership type.
- **Possible values**:

  - `Domestic Ultimate Owner`
  - `Immediate Shareholder`
  - `Intermediate Shareholder`
  - `Ultimate Beneficial Owner`

### ShareholderType

- **Type**: multipicklist
- **Properties**: Create, Filter, Nillable, Restricted picklist, Update
- **Description**: Specifies the type of the shareholder.
- **Possible values**:

  - `Shareholding`
  - `Voting Rights`
  - `Beneficiary of a Trust`
  - `Sole Proprietor`
  - `Partner`

### StartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the relationship between the applicant and the related applicant started.

### TotalSharePercent

- **Type**: percent
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total percentage of shares owned by the stakeholder, combining both direct and indirect ownership.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ApplicantApplicantRelationChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [ApplicantApplicantRelationFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [ApplicantApplicantRelationHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [ApplicantApplicantRelationOwnerSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [ApplicantApplicantRelationShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
