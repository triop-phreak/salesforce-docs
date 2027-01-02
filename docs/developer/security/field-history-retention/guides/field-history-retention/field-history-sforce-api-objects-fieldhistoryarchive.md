---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc67aa938ccc494ba123b34663ec2b1e331ee3ad3adb0e47a3b7459a49163d84
title: FieldHistoryArchive
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/field-history-retention/guides/field-history-retention/field-history-sforce-api-objects-fieldhistoryarchive.md
canonical_url: https://developer.salesforce.com/docs/platform/field-history-retention/guide/field-history-sforce-api-objects-fieldhistoryarchive.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 323d3399e9f5055c681e145c005a04f6dfec73eb266bd0864ba64fbf69c1b873
products:
  - Security
---

# FieldHistoryArchive

Represents field history values for all objects that retain field history. `FieldHistoryArchive` is a big object, available only to users with the “Retain Field History” permission. This object is available in API version 29.0 and later.

Each instance of the `FieldHistoryArchive` object represents a single change in the value of a field. `FieldHistoryArchive` stores history for both standard and custom fields.

The `Field` field returns the name of the field unless the parent field or object is deleted, in which case it returns the field ID. You can use the ID to retrieve the old field and object name from the `FieldNameAfterArchival` and `ParentNameAfterArchival` fields, respectively.

## Supported Calls

`describeSObjects()`, `query()`

## Fields

### ArchiveFieldName

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: The name of the field at the time the data was archived. If the field name changed, the name is sometimes not the same for all records related to a single field.

### ArchiveParentName

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: The name of the parent object at the time the data was archived. If the object name changed, the name is sometimes not the same for all records related to a single field.

### ArchiveParentType

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: The type of the field at the time the data was archived. If the field type changed, the type is sometimes not the same for all records related to a single field.

### ArchiveTimestamp

-   **Type**: dateTime
-   **Properties**: Nillable
-   **Description**: The date and time at which the data was archived.

### CreatedById

-   **Type**: reference
-   **Properties**: Nillable
-   **Description**: The user ID of the user who created the original record.

### CreatedDate

-   **Type**: dateTime
-   **Properties**: Nillable, Sort
-   **Description**: The date and time at which the original record was created.

### Field

-   **Type**: picklist
-   **Properties**: Restricted picklist
-   **Description**: The name of the field that was changed. If the field is deleted from the parent object, the `Field` field contains the field ID instead.

### FieldHistoryType

-   **Type**: picklist
-   **Properties**: Filter, Nillable, Restricted picklist, Sort
-   **Description**: The name of the object that contains the field history.
-   **Possible values**:

    -   `Account`
    -   `Article`
    -   `Asset`
    -   `AuthorizationFormConsent` – Available in version 58.0 and later.
    -   `Case`
    -   `CommSubscriptionConsent` – Available in version 58.0 and later.
    -   `Contact`
    -   `ContactPointConsent` – Available in version 58.0 and later.
    -   `ContactPointTypeConsent` – Available in version 58.0 and later.
    -   `Contract`
    -   `ContractLineItem`
    -   `Crisis`
    -   `Employee`
    -   `EmployeeCrisisAssessment`
    -   `Entitlement`
    -   `Individual`
    -   `InternalOrganizationUnit`
    -   `Knowledge`
    -   `Lead`
    -   `Opportunity`
    -   `Order`
    -   `OrderItem`
    -   `PartyConsent` – Available in version 58.0 and later.
    -   `Pricebook2`
    -   `PricebookEntry`
    -   `Product2`
    -   `ServiceAppointment`
    -   `ServiceContract`
    -   `Solution`
    -   `WorkOrder`
    -   `WorkOrderLineItem`

### HistoryId

-   **Type**: reference
-   **Properties**: Filter, Sort
-   **Description**: The ID of the relevant history object (for example, AccountHistory). This field is available in versions 42.0 and later.

### Id

-   **Type**: ID
-   **Properties**: Defaulted on create, Filter, idLookup
-   **Description**: The ID of the archived record. It’s useful to have a field’s ID for fields that you’ve deleted. (Field names aren’t retained in history when you delete fields from Salesforce.)

### NewValue

-   **Type**: anyType
-   **Properties**: Nillable
-   **Description**: The new value of the modified field.

### OldValue

-   **Type**: anyType
-   **Properties**: Nillable
-   **Description**: The previous value of the modified field.

### ParentId

-   **Type**: reference
-   **Properties**: Filter, Sort
-   **Description**: The ID of the object that contains the field (the parent object).

## Usage

When sorting fields, order them as follows:

1.  `FieldHistoryType` `ASC`
2.  `ParentID` `ASC`
3.  `CreatedDate` `DESC`

