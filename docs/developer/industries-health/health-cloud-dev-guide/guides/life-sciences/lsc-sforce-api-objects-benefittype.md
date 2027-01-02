---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85afcc486fc4a1d291436649a31b64900ac9f9cd9e75e5b8e108266aff4304a0
title: BenefitType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/life-sciences/lsc-sforce-api-objects-benefittype.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-benefittype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 207f45908795d45a71a940908f5e0eb9f7526d7c4a9a2f779b46ab57c696a2d5
products:
  - Life Sciences
---

# BenefitType

Represents information about the type of benefits, such as Financial Assistance Program, available to the care program enrollee. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Benefit Type Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Required. The name of the benefit type.

### Category

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The category of the benefit type. Picklist values aren't provided for this field and must be added based on the requirements of the organization.

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of benefit type.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### ProcessType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Required. The process type associated with the benefit.

    The possible value is:

    -   `Financial Assistance Program`

This value is available in API version 61.0 and later.

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The process type associated with the benefit.
-   **Possible values**:

    -   `Monetary`
    -   `Service`
    -   `Goods`

### UnitofMeasureId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unit of measure for the benefit.

    This is a polymorphic relationship field.

-   **Relationship Type**: UnitofMeasure
-   **Refers To**: UnitofMeasure

## Associated Objects

This object has these associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [BenefitTypeOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [BenefitTypeShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

