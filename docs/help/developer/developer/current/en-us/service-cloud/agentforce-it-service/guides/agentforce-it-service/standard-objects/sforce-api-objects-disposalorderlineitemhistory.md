---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19828e3bf76cdf26ae69276e2e80b98144a76498cabc5739cdbbc43ba5270edc
title: DisposalOrderLineItemHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-disposalorderlineitemhistory.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-disposalorderlineitemhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41c5bdb3b480a846f1fcc85b000cd7eccae37128d752fcf061feb2e502915f31
products:
  - Agentforce IT Service
---

# DisposalOrderLineItemHistory

Represents the history of changes made to a disposal order line item. This object is available in API version 67.0 and later.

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

### DisposalOrderLineItemId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The disposal order line item associated with the history entry. This field is a relationship field.
-   **Relationship Name**: DisposalOrderLineItem
-   **Refers To**: DisposalOrderLineItem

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

