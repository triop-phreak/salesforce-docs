---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3976c06d8feb246ef55b7f273fa125bbd9adb3bf3b46e3b3db2d73954499186
title: GrpCensusGrpClassSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-grpcensusgrpclasssummary.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-grpcensusgrpclasssummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c03ea0ec5e96f8ee755577775282df55e15483071e078361d73556683342e5df
products:
  - Financial Services
---

# GrpCensusGrpClassSummary

Represents a junction between group census and group class to get statistics about the group class members for the associated group census.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### FullTimeMemberCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Number of full-time members.

### GroupCensusId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The group census associated with the record.

  This field is a relationship field.

- **Relationship Name**: GroupCensus
- **Relationship Type**: Master-detail
- **Refers To**: GroupCensus (the master object)

### GroupClassId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The group class associated with the record.

  This field is a relationship field.

- **Relationship Name**: GroupClass
- **Refers To**: GroupClass

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### MbrWithMoreThan1ChldCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Number of members who have one or more children as dependents. Use in tier-based rating during quote and contract.

### MbrWithMoreThan2ChldCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Number of members who have two or more children as dependents. Use in tier-based rating during quote and contract.

### MbrWithoutDependentCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Number of single members who haven't declared any dependents for plan enrollment.

### MemberOptOutCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Number of members who have opted out of plan enrollment and don't want to participate in the employer's benefits program.

### MemberWithDependentCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Number of members who have dependents and no spouse.

### MemberWithOneChildCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Number of members who have only one child as a dependent. Use in rating during quote and contract.

### MemberWithSpouseCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Number of members who have a spouse and no dependents.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Name of the census.

### PartTimeMemberCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Number of part-time members.

### TotalDependents

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Number of dependents.

### TotalMemberPlusDependent

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Number of members and dependents.

### TotalMembers

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Number of members.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [GrpCensusGrpClassSummaryChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [GrpCensusGrpClassSummaryHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
