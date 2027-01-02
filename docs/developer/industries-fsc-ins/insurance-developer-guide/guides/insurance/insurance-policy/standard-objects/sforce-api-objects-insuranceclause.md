---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ecbd655b05ea0cfc62bd7b744de8b9b73a5e4ddf2117234692138519965c26ed
title: InsuranceClause
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/standard-objects/sforce-api-objects-insuranceclause.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/sforce-api-objects-insuranceclause.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 597b3eb4fcd5da4b1c625c6edddae23dc989bf6703c86d7ca62b598e12542c56
products:
  - Insurance
---

# InsuranceClause

Defines the terms and conditions associated with a product. For example, an Avocation Clause excludes coverage if the insured engages in a risky hobby. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApiName

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The unique name of the insurance clause.

### Code

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique code that represents the insurance clause.

### ContentText

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The template, containing `variables`, used to generate the clause statement.

### CreationMethod

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**:

    Specifies how the insurance clause is added.

-   **Possible values**:

    -   `AutoAdded`
    -   `Manual`

### EffectiveDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The date when the insurance clause becomes active.

### ExpirationDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The date when insurance clause becomes inactive.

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
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the insurance clause.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**:

    Specifies the type of insurance clause.

-   **Possible values**:

    -   `Clause`
    -   `Exclusion`

### Variables

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The variables (tokens) in the `ContentText`that are replaced with values when generating the clause statement.

