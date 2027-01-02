---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30370f900c285375eb84c3d0add7c0eec38c415838cf876f2f65e3ac59f1651f
title: HealthConditionDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/fhir-r4-objects/hc-r4-api-objects-healthconditiondetail.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/hc-r4-api-objects-healthconditiondetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7252e93beb31a095adf28eb2269903ee19964020392b00807bcd3b00883a7f95
products:
  - Life Sciences
---

# HealthConditionDetail

This child object is used to associate body site and laterality codes to HealthCondition records. This object is available in API version 52.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DetailCodeId

-   **Type**: Polymorphic Master-Detail reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: References a code set or code set bundle that adds information to a HealthCondition record.
-   **Referenced Objects**: CodeSet, CodeSetBundle

### DetailType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Speicifies the type of information represented by the detail code that’s accosicated to the HealthCondition record.
-   **Possible values**:

    -   `Body Site`
    -   `Laterality`

### HealthConditionId

-   **Type**: Master-Detail reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent HealthCondition record to which the body site and laterality information is being added.
-   **Referenced Objects**: HealthCondition

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The system-generated name of the HealthConditionDetail record.

## Usage

-   Use the HealthConditionId field to reference the parent HealthCondition record that the additional information is being associated to.
-   Use the DetailType picklist to specify the type of code that’s being associated to the HealthCondition record.
-   Use the DetailCodeId field to reference the code set or code set bundle record with the associated information.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [HealthConditionDetailFeed](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [HealthConditionDetailHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [HealthConditionDetailChangeEvent](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/sforce-api-associated-objects-change-event.md) (API version 61.0)

    - : Change events are available for the object.

