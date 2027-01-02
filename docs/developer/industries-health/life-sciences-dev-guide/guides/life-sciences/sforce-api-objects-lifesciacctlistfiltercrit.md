---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76a82dc2700d083b58a5d15000f92d40999c8b4d2feab35a93cbccaeb8963016
title: LifeSciAcctListFilterCrit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifesciacctlistfiltercrit.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifesciacctlistfiltercrit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39a6e7b8778d8ce5111f801ae25f7f6f4890c8b148bfda154f6bfc359bb4673b
products:
  - Life Sciences
---

# LifeSciAcctListFilterCrit

Stores the rules and conditions derived from the Account object or its supported direct relationship objects to filter Life Sciences accounts. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

LifeSciAcctListFilterCrit isn't available in the Object Manager and can't be customized.

## Fields

### ColumnApiName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The API name of Life Science Account List Object field.

### ColumnDataType

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The type of the Life Science Account List object field.

### ColumnValue

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Stores the value against which the Life Science Account List object field is evaluated.

### LifeSciAccountListObjectId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Stores the Life Science Account List object associated with the filter criteria.

    This field is a relationship field.

-   **Relationship Name**: LifeSciAccountListObject
-   **Relationship Type**: Master-detail
-   **Refers To**: `LifeScienceAccountListObject` (the master object)

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of Life Science Account List Filter Criteria.

### OperatorType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Stores the information about an operator that will be used to evaluate a criteria.
-   **Possible values**:

    -   `Contains`
    -   `DoesNotContain`—Does Not Contain
    -   `Equals`
    -   `GreaterOrEqual`—Greater Or Equal
    -   `GreaterThan`—Greater Than
    -   `In`
    -   `LessOrEqual`—Less Or Equal
    -   `LessThan`—Less Than
    -   `NotEqualTo`—Not Equal To

### SequenceNumber

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The sequence number of the Life Science Account List Filter Criteria in the filter logic of the related account list.

### SourceSystemIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The identifier of the record in the source system.

### SourceSystemName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the system from which data is loaded into the object.

