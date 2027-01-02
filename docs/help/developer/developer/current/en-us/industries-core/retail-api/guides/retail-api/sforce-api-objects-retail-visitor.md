---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c26ca8bfbe0147c2d625b70d141d27421072b17bed246b5e54c98e423b84f3e
title: Visitor
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-retail-visitor.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-retail-visitor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d73422d7a9153b3ff96cd1e144941583054b3af84c046b68697f9e7990416b1
products:
  - Consumer Goods
---

# Visitor

Represents the sales reps performing visits. This object is available in API version 49.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssigneeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Lookup to the person assigned as the visitor. This fields references the `User`, `ServiceResource`, and `Contact` objects.

### IsPrimaryResource

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the visitor is the primary visitor for a visit.

### IsRequired

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the user is a required visitor for the visit.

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
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the visitor.

### VisitId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Lookup to the `Visit` record this visitor is associated with.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

-   **[VisitorFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.

