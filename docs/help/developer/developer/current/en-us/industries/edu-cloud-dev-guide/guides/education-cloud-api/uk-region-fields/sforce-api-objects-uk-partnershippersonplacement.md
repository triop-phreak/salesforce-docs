---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e51ef9386c702af3cb8ee52db56488538764ee57815973728edcd6da1b6f291
title: PartnershipPersonPlacement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/uk-region-fields/sforce-api-objects-uk-partnershippersonplacement.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-uk-partnershippersonplacement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26c890cc381d1a52b7a9dc3e6da8d5bc38ec3ca07c2d5de681dac877aab0b67c
products:
  - Education
---

# PartnershipPersonPlacement

Represents an individual's verified placement or participation delivered through a Partnership Agreement, linked to a specific program, and partner organization, including on-campus, research, internship, and employment experiences. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

These fields are available only if United Kingdom Compliance and Configuration is turned on.

## Fields

### CollaborativeProvisionType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the collaborative provision arrangement that's associated with the placement.
-   **Possible values**:

    -   `01`—01 - Engagement is part of a collaborative programme between the reporting provider and an overseas partner where the student studies mainly in the UK
    -   `02`—02 - Engagement is part of a collaborative programme between the reporting provider and an overseas partner where the student studies mainly overseas

### CountryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The country where the placement occurs.

    This field is a relationship field.

-   **Relationship Name**: Country
-   **Refers To**: GeoCountry

### CourseOfferingId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The course offering that's associated with the placement.

    This field is a relationship field.

-   **Relationship Name**: CourseOffering
-   **Refers To**: CourseOffering

### Duration

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The duration of the placement.

### DurationType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the unit or method that's used to to quantify the duration of the placement.
-   **Possible values**:

    -   `01`—01 - Months
    -   `02`—02 - Weeks
    -   `03`—03 - Days
    -   `04`—04 - Hours

### HostIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the host organization that's associated with the placement.

### HostIdentifierType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of the ID of the host organization that's associated with the placement.
-   **Possible values**:

    -   `01`—01 - UKPRN
    -   `02`—02 - URN
    -   `05`—05 - HESA identifier

### MobilityScheme

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the mobility scheme that's associated with the placement.
-   **Possible values**:

    -   `01`—01 - Provider
    -   `02`—02 - Sandwich placement which meets the criteria set out by funding councils, not including ERASMUS+ or Turing Scheme
    -   `03`—03 - ERASMUS +
    -   `04`—04 - Other scheme
    -   `05`—05 - Turing Scheme
    -   `06`—06 - Taith

### PartnerEngagementNumber

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The engagement number that's used by the partner that previously returned the learner as part of a learning.

### PartnerLearnerIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The learner ID that's used by the partner that returned the learner as part of a learning.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PartnershipPersonPlacementChangeEvent](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [PartnershipPersonPlacementShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

