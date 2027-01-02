---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce8a23cfdc04d270a1cf175ac6c15b1784e2c2a5d65d16c25a8e5e79b3d96a28
title: InsPolicyBenefitEligibility
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-inspolicybenefiteligibility.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-inspolicybenefiteligibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c19babca6942ec87d495f668e9f9726b1f11b7f10f83a6e10f2580702b13f83
products:
  - Financial Services
---

# InsPolicyBenefitEligibility

Represents information about insurance eligibility of an employee that belongs to a specific group class. This object is available in API version 61 and later.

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
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The group class of employees that's associated with the eligibility rule

  This field is a relationship field.

- **Relationship Name**: GroupClass
- **Refers To**: GroupClass

### InsBnftEligDefinitionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The eligibility rule that is applicable under specific insurance policy or policy coverage for specific group class of employees.

  This field is a relationship field.

- **Relationship Name**: InsBnftEligDefinition
- **Refers To**: InsBnftEligDefinition

### InsPolicyBenefitEligibility

- **Details**: The insurance policy benefit that's associated with the eligibility rule.

### InsurancePolicyCoverageId

- **Details**: The insurance policy coverage that's associated with the eligibility rule.

### InsurancePolicyId

- **Details**: The insurance policy that's associated with the eligibility rule.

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

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [InsPolicyBenefitEligibilityChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object in API version 62.0 and later.

- [InsPolicyBenefitEligibilityHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [InsPolicyBenefitEligibilityOwnerSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [InsPolicyBenefitEligibilityShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
