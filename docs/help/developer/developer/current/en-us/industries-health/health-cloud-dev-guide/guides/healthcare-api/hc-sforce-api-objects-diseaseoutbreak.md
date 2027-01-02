---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2843011cb5230075be36e83a3068d2c99be5739aa942f2758b71091b570fb350
title: DiseaseOutbreak
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-sforce-api-objects-diseaseoutbreak.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-sforce-api-objects-diseaseoutbreak.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f40a46da5aeb2cf71f5f6dc947b6d9da2678864b1ee07869d3982c221b1158e2
products:
  - Health
---

# DiseaseOutbreak

Represents a disease outbreak monitored by the public health organization. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the disease outbreak.

### DetectionDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The date and time of the disease outbreak detection.

### DiseaseDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The disease definition associated with the disease outbreak.

    This field is a relationship field.

-   **Relationship Name**: DiseaseDefinition
-   **Refers To**: DiseaseDefinition

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The end date and time of the disease outbreak.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### LocationReferenceRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The location, address, or healthcare facility associated with the disease outbreak.

    This field is a polymorphic relationship field.

-   **Relationship Name**: LocationReferenceRecord
-   **Refers To**: Address, HealthcareFacility, Location

### ManuallyRecordedconfirmedCnt

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The manually recorded count of people affected by the disease outbreak, based on informal reports.

### ManuallyRecordedsuspectedCnt

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The manually recorded count of people suspected to be affected by the disease outbreak, based on informal reports.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the disease outbreak.

### OutbreakLevel

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the geographical scope of the outbreak, such as local, multi-jurisdictional, provincial, national, or facility-based.
-   **Possible values**:

    -   `Facility`
    -   `Local`
    -   `MultiJurisdictional`
    -   `National`
    -   `Provincial`

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### RelatedDiseaseOutbreakId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A related outbreak associated with the disease outbreak.

    This field is a relationship field.

-   **Relationship Name**: RelatedDiseaseOutbreak
-   **Refers To**: DiseaseOutbreak

### ReportedById

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The user who reported the disease outbreak.

    This field is a polymorphic relationship field.

-   **Relationship Name**: ReportedBy
-   **Refers To**: User

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The start date and time of the disease outbreak.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the disease outbreak.
-   **Possible values**:

    -   `Completed`
    -   `InProgress`
    -   `New`

### TotalConfirmedCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The total confirmed count of people affected by the disease outbreak.

### TotalSuspectedCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The total suspected count of people affected by the disease outbreak.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [DiseaseOutbreakChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [DiseaseOutbreakHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [DiseaseOutbreakOwnerSharingRule](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [DiseaseOutbreakShare](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

