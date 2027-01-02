---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 302e533b9d9565f01d1735adb2bca57989bfeb670ad75a559d02ad5527fdc85f
title: MaterialityStkhldrCatg
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-materialitystkhldrcatg.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-materialitystkhldrcatg.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f01eb2ba91b4ab388f65cf32092fd54dfedde2c26735fab2c5bc568910367b11
products:
  - Net Zero
---

# MaterialityStkhldrCatg

Represents a category to organize materiality stakeholders into groups, such as employees, shareholders, suppliers, and customers. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Category

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the materiality stakeholder category.
-   **Possible values**:

    -   `Business Review`
    -   `Customer and Supplier`
    -   `Employees`
    -   `Global Agenda Setter`
    -   `Investor`
    -   `Leadership`
    -   `Regulator`

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the materiality stakeholder category.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (`LastReferencedDate`) and not viewed.

### MaterialityAssessmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The materiality assessment associated with the stakeholder category. This field is a relationship field.
-   **Relationship Name**: MaterialityAssessment
-   **Relationship Type**: Lookup
-   **Refers To**: MaterialityAssessment

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the stakeholder category.

### WeightingPercent

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage weighting given to the relevant responses provided by the stakeholder category.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [MaterialityStkhldrCatgFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [MaterialityStkhldrCatgHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





