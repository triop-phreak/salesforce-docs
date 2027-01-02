---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e208c005a7db6723b94f7b83760b3d66d939aca5851a3d51dfd7b38fcc1cf4f2
title: InsContributionPlnGroupCls
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-inscontributionplngroupcls.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-inscontributionplngroupcls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 916f1695384dd5657f61c6c7e7ef79c48ee667e798858eb71e8cc0b0185c1a84
products:
  - Financial Services
---

# InsContributionPlnGroupCls

Represents a junction between employee group class and their contribution towards their insurance. This object is available in API version 61 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CurrencyIsoCode

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: If multiple currencies are enabled, this field contains the currency ISO code associated with the record.
- **Default value**: `USD`
- **Possible values**:

  - `EUR`—Euro
  - `GBP`—British Pound
  - `USD`—U.S. Dollar

### GroupClassId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The group class of an employee to which the insurance contribution plan is applicable.

  This field is a relationship field.

- **Relationship Name**: GroupClass
- **Refers To**: GroupClass

### InsuranceContributionPlanId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The insurance contribution plan that's assigned to group class of an employee.

  This field is a relationship field.

- **Relationship Name**: InsuranceContributionPlan
- **Refers To**: InsuranceContributionPlan

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the insurance policy benefit eligibility record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner of this object.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [InsContributionPlnGroupClsChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object in API version 62.0 and later.

- [InsContributionPlnGroupClsHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [InsContributionPlnGroupClsOwnerSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [InsContributionPlnGroupClsShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
