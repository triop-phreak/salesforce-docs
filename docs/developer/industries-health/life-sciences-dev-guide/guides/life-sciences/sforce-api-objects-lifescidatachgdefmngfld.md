---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6100772b228730e042375d781c7ea7424fc690abd65bd850c4e55000ab199db
title: LifeSciDataChgDefMngFld
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifescidatachgdefmngfld.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifescidatachgdefmngfld.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b758f17b0bc205477725d8da6ef8620ed82cac8bb193ff98101f13df7ea418d0
products:
  - Life Sciences
---

# LifeSciDataChgDefMngFld

Represents the fields for which the data change request is configured for all objects. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### CountryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The country associated with the object.

    This field is a relationship field.

-   **Relationship Name**: Country
-   **Refers To**: LifeSciCountry

### FieldApiName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The API name of the data change request definition field.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` isn’t null, the user accessed this record or list view indirectly.

### LifeSciDataChgDefId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The data change request definition associated with the object.

    This field is a relationship field.

-   **Relationship Name**: LifeSciDataChgDef
-   **Refers To**: LifeSciDataChangeDef

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The identifier assigned to the data change record by an external data source.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner of this object.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### ShouldApplyChngImmediately

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Determines whether changes to this field must be applied immediately.
-   **Default value**: `false`

### SourceSystemIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The identifier of the record in the source system.

### SourceSystemName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the system from which data is loaded into this object.

### ValidationType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies whether the validation type for the data change request is internal or external.
-   **Possible values**:

    -   `External`
    -   `Internal`

## Associated Object

This object has the following associated object. If the API version isn’t specified, it's available in the same API versions as this object. Otherwise, it's available in the specified API version and later.

- LifeSciDataChgDefMngFldShare

    - : Sharing is available for the object.

