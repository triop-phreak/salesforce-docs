---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f126b13d90f5e751ccab47197912a9a2803c85866f8e73571831e8acf7bfb72d
title: UnitOfMeasureConversion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/sforce-api-objects-unitofmeasureconversion.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-unitofmeasureconversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9eeebd69989c1d411c80489d153273aa043cce24bd937fec2332abe02af851ff
products:
  - Sales Cloud
---

# UnitOfMeasureConversion

Represents the information used to convert a measurement value from a unit of measure to another. This object is available in API version 52.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ConversionFactor

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The conversion factor for the conversion.

### FromUnitOfMeasureId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unit of measure to be converted.

    This is a relationship field.

-   **Relationship Name**: FromUnitOfMeasure
-   **Relationship Type**: Lookup
-   **Refers To**: UnitOfMeasure

### ToUnitOfMeasureId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unit of measure to be converted to.

    This is a relationship field.

-   **Relationship Name**: ToUnitOfMeasure
-   **Relationship Type**: Lookup
-   **Refers To**: UnitOfMeasure

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- UnitOfMeasureConversionFeed

    - : Feed tracking is available for the object.

- UnitOfMeasureConversionHistory

    - : History is available for tracked fields of the object.

- UnitOfMeasureConversionOwnerSharingRule

    - : Sharing rules are available for the object.

- UnitOfMeasureConversionShare

    - : Sharing is available for the object.

