---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1b9003b1e10b36a3642da8d64b48b528830a8bbf27471676f05aa4d3b1ac4d6
title: GroupClassContribution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-groupclasscontribution.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-groupclasscontribution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42aeb15ec2fbcb9bc3a2113fcf6f397fb73faa5d1916373a0b6074c71be6feec
products:
  - Financial Services
---

# GroupClassContribution

Represents employer or group contributions for GroupClass members and their dependents on a per product category such as medical, dental, or vision. Child object of GroupClass. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Amount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The employer's contribution currency amount for the corresponding contract plan. If MemberType is Subscriber or not specified, the contribution amount is for the main member. If MemberType is Dependent, the contribution amount is for the dependents.

### ContractGroupPlanId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The contract group plan associated with the group class contribution.

  This is a relationship field.

- **Relationship Name**: ContractGroupPlan
- **Relationship Type**: Lookup
- **Refers To**: ContractGroupPlan

### EffectiveEndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Effective end date of the group class contribution.

### EffectiveStartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Effective start date of the group class contribution.

### GroupBenefitProductCategory

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the group benefit product category.

### GroupClassId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The group class associated with the group class contribution.

  This is a relationship field.

- **Relationship Name**: GroupClass
- **Relationship Type**: Lookup
- **Refers To**: GroupClass

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

### MemberType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the member type.
- **Possible values**:

  - `Dependent`
  - `Subscriber`

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Name of the group class contribution.

### Percentage

- **Type**: percent
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The employer's contribution percentage amount for the corresponding contract plan. If MemberType is Subscriber or not specified, the contribution amount is for the main member. If MemberType is Dependent, the contribution amount is for the dependent.

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the contribution type.
- **Possible values**:

  - `Amount`
  - `Percentage`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [GroupClassContributionChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object in API version 62.0 and later.

- [GroupClassContributionHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
