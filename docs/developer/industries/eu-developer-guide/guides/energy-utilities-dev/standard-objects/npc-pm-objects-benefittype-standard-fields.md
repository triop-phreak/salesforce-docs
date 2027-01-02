---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a444842c421605d20a4308683f33ea6ed45766124b59105b6a42dccade1d3ca
title: BenefitType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/npc-pm-objects-benefittype-standard-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/npc-pm-objects-benefittype-standard-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e62a848bc87d5e4a3b734f258d9a702befbccc1a6760bc0d431e442693dc0934
products:
  - Energy and Utilities
---

# BenefitType

Represents information about the type of benefits such as Participatory Services available to the program manager. This object is available with Program Management in API version 57.0 and later.

## Fields

### BenefitTypeName

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The category of the benefit type. Picklist values aren't provided for this field and must be added based on the requirements of the organization.

### Category

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required.
-   **Possible values**:

    -   `CalculatedEnergySavings`
    -   `ContractorEnrollment`
    -   `IncentiveOrRebate`
    -   `InstallationServices`

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of benefit type.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the benefit type.

### ProcessType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Required. The process type associated with the program management benefit type.
-   **Possible values**:

    -   `Program Management`

### Type

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of benefit being offered as part of the program.
-   **Default value**: `Service`
-   **Possible values**:

    -   `Goods`
    -   `Monetary`
    -   `Service`

### UnitofMeasureId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The identifier of the unit of measure that's used to calculate the benefit type.

    This field is a relationship field.

-   **Relationship Name**: UnitofMeasure
-   **Relationship Type**: Lookup
-   **Refers To**: UnitOfMeasure

