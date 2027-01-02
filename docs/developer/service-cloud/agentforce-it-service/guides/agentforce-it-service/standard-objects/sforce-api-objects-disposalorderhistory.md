---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 341047367e96f79789b717983152768cb31e44c73bea3d9a0b355628035244cf
title: DisposalOrderHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-disposalorderhistory.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-disposalorderhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 189dad69d972a0e23a06c7b64879e759784d894934d741be430f54d16cf5c0ac
products:
  - Agentforce IT Service
---

# DisposalOrderHistory

Represents the history of changes made to a disposal order. This object is available in API version 67.0 and later.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### DataType

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The data type of the changed field.
-   **Possible values**:

    -   `Address`
    -   `AnyType`
    -   `AutoNumber`
    -   `Base64`
    -   `BitVector`
    -   `Boolean`
    -   `Content`
    -   `Currency`
    -   `DataCategoryGroupReference`
    -   `DateOnly`
    -   `DateTime`
    -   `Division`
    -   `Double`
    -   `DynamicEnum`
    -   `Email`
    -   `EncryptedBase64`
    -   `EncryptedText`
    -   `EntityId`
    -   `EnumOrId`
    -   `ExternalId`
    -   `Fax`
    -   `File`
    -   `HtmlMultiLineText`
    -   `HtmlStringPlusClob`
    -   `InetAddress`
    -   `Json`
    -   `Location`
    -   `MultiEnum`
    -   `MultiLineText`
    -   `Namespace`
    -   `Percent`
    -   `PersonName`
    -   `Phone`
    -   `Raw`
    -   `RecordType`
    -   `SfdcEncryptedText`
    -   `SimpleNamespace`
    -   `StringPlusClob`
    -   `Switchable_PersonName`
    -   `Text`
    -   `TimeOnly`
    -   `Url`
    -   `YearQuarter`

### DisposalOrderId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The disposal order associated with the history entry. This field is a relationship field.
-   **Relationship Name**: DisposalOrder
-   **Refers To**: DisposalOrder

### Field

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: The field that was changed.

### NewValue

-   **Type**: anyType
-   **Properties**: Nillable, Sort
-   **Description**: The new value of the changed field.

### OldValue

-   **Type**: anyType
-   **Properties**: Nillable, Sort
-   **Description**: The previous value of the changed field.

