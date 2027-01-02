---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e415502029951def98246023ad622147766436d67e7ba41295297e896b06e5d
title: CareFeeScheduleItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-carefeescheduleitem.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-carefeescheduleitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a694339f1c134ab458092cfc2fd8ded8569d726d7b85d4bc4dd6912b6e113c1
products:
  - Health
---

# CareFeeScheduleItem

Stores procedure level fees for a fee schedule definition. This object is available in API version 54.0 and later with the Provider Network Management permission set license.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CareFeeScheduleItemKey

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: A unique key assigned to the Care Fee Schedule Item record.

### FacilityPrice

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The fees when the procedure is performed in a facility location such as a hospital or Ambulatory Surgical Center (ASC).

### FeeScheduleDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The Fee Schedule Definition associated with the Care Fee Schedule Item.

    This is a relationship field.

-   **Relationship Name**: FeeScheduleDefinition
-   **Relationship Type**: Master-Detail
-   **Refers To**: FeeScheduleDefinition

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced the record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed the record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the Care Fee Schedule Item.

### NonFacilityPrice

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The fees when the procedure is performed in a non-facility location such as the physician's office.

### ProcedureCodeDescription

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the procedure code.

### ProcedureCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The industry standard code for the procedure such as CPT or HCPCS.

    This is a relationship field.

-   **Relationship Name**: ProcedureCode
-   **Relationship Type**: Lookup
-   **Refers To**: CodeSetBundle

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CareFeeScheduleItemFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [CareFeeScheduleItemHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [CareFeeScheduleItemChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API version 61.0)

    - : Change events are available for the object.

