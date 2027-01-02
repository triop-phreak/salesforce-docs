---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4066e6abbff42ed49d539a83a2b0d980527273226500a731f585a27f0b3d4d89
title: CareProgramCampaign
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-careprogramcampaign.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-careprogramcampaign.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a47d5b1594e3334da997c5d1b652b4054ffc99b2672d2b50b46ed79dcd63baf
products:
  - Life Sciences
---

# CareProgramCampaign

Represents a relationship between the Care Program object and the Campaign object. This junction object enables admins to associate one or more campaigns to a program.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`,  `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CampaignId

-   **Type**: Lookup(Campaign)
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The campaign associated to the care program.

### CareProgram

-   **Type**: Master-Detail(Care Program)
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Name of the care program.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it's possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, Sort
-   **Description**: A short name for the care program campaign.

### SourceSystem

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: System from which the care program campaign was sourced.

### SourceSystemIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the system from which the record was sourced.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The status of the care program campaign record.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [CareProgramCampaignChangeEvent](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API Version 62.0)

    - : Change events are available for the object.

- [CareProgramCampaignFeed](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [CareProgramCampaignHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

