---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4f6c2cbea3450369440f3ff49cd7b8b378debdd981efe6914977655a7715863
title: BenefitType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/program-management/standard-objects/npc-pm-objects-benefittype-standard-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-pm-objects-benefittype-standard-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 627a5aed441683f764caf9f06e96f9f43775c2c18d562aeb7b97171e9707ee48
products:
  - Nonprofit
---

# BenefitType

Represents the type of benefit being delivered. Use benefit types in conjunction with units of measure to report on how many or how much of a type of benefit your organization delivers across programs. This object is available with Program Management in API version 57.0 and later.

## Fields

### Category

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. The category of the benefit type. Picklist values aren't provided for this field and must be added based on the requirements of the organization.

### Description

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The description of benefit type.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the benefit type.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner of this record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### ProcessType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Required. The process type associated with the program management benefit type.

  Possible value: `Program Management`

### Type

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the type of benefit being offered as part of the program.
- **Default value**: `Service`
- **Possible values**:

  - `Goods`
  - `Monetary`
  - `Service`

### UnitofMeasureId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The identifier of the unit of measure that's used to calculate the benefit type.

  This field is a relationship field.

- **Relationship Name**: UnitofMeasure
- **Relationship Type**: Lookup
- **Refers To**: UnitOfMeasure
