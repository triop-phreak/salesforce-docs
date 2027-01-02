---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a414cfa8e64e7f6702604dfae5800fc7637beadc0d82714edf6a59ca6a45eab
title: QuoteLineItemInsProductClause
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/standard-objects/sforce-api-objects-quotelineiteminsproductclause.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/sforce-api-objects-quotelineiteminsproductclause.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4bc24f049e4c25195ed3da9dc607bbd5a3beff764568d8f800e4902e257427e7
products:
  - Insurance
---

# QuoteLineItemInsProductClause

Represents all clauses associated with the products that are applicable to a specific quote line item. For example, if auto insurance quote "ABC" includes both a Free Look clause and an Excluded Driver clause, the object will have two records, one for each clause applicable to the quote line item.  This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ClauseText

-   **Type**: textarea
-   **Properties**: Create, Update
-   **Description**: The generated clause text based on rule evaluation.

### ConstraintModelDeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: The developer name of the the constraint model used to generate clauses.

### CreationMethod

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort
-   **Description**:

    Indicates how the quote item insurance product clause is added.

-   **Possible values**:

    -   `AutoAdded`
    -   `Manual`

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: The description of the quote item insurance product clause.

### EffectiveDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The date when the quote item insurance product clause becomes active.

### ExpirationDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the quote item insurance product clause becomes inactive.

### InsuranceProductClauseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the insurance product clause associated with the quote item insurance product clause. This field is a relationship field.
-   **Relationship Name**: InsuranceProductClause
-   **Refers To**: InsuranceProductClause

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`), but not viewed it.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort
-   **Description**: The name of the quote item insurance product clause.

### QuoteLineItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The quote line item associated with the quote item insurance product clause. This field is a relationship field.
-   **Relationship Name**: QuoteLineItem
-   **Relationship Type**: Master-detail
-   **Refers To**: QuoteLineItem (the master object)

