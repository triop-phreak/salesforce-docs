---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a929a4f2df7d01fbc62c19ce532e3590ace3f6932675a1b7d772c35acd9db723
title: InternalOrganizationUnit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-internalorganizationunit.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-internalorganizationunit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4ca634d1ee1e88905c475aab2554c1516ce325860b129dc9c7699e275c00277
products:
  - Salesforce Platform
---
# InternalOrganizationUnit

Represents an organization that an Employee belongs to.

## Version

Introduced in API version 48.0.

In API version 49.0 and later, this object supports reports, criteria-based sharing rules, and history tracking, plus you can exclude individual fields from custom page layouts.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, you have either a Workplace Command Center permission set license and the Provides access to Workplace Command Center features system permission, or the Employee Management and Employee User add-on licenses. This object is also available with the Referral Marketing license.

## Fields

### City

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Country

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### CountryCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A description of the organization the Employee is working in.

### GeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### Latitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### Longitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### OrganizationCode

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. The code of the organization the Employee is working in.

### OrganizationName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The name of the organization the Employee is working in.

### ParentOrganizationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A reference to the parent organization.
- **Relationship name:** ParentOrganization
- **Relationship type:** relationship
- **Refers to:** [InternalOrganizationUnit](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-internalorganizationunit.html)

### PostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### State

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### StateCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Street

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 60.0
- **Description:** Specifies whether the record is for an internal or an external organization.
- **Possible values:**
  - **EXTERNAL_BUSINESS_UNIT** — EXTERNAL_BUSINESS_UNIT
  - **INTERNAL_ORGANIZATION** — INTERNAL_ORGANIZATION

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [InternalOrganizationUnitHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md): Introduced in API version 49.0.

- [InternalOrganizationUnitOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [InternalOrganizationUnitShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md): Introduced in API version 49.0.

