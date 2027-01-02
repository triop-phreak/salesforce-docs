---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d657214ccbcedb6719a817b83ada0a58fad6abaae111fc1f379cb240a0234bcb
title: NtfcnCondition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/tooling-apis/tooling-api-objects-ntfcncondition.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/tooling-api-objects-ntfcncondition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2659e3d0d495e8ba12f967c7dab00a894044763c08666ecf91e4b98a2cb8dca1
products:
  - Agentforce IT Service
---

# NtfcnCondition

Represents the conditions associated with the definition of a notification that's configured for a specific object. For example, the Notification for Creation of Problems is a setup definition with a criteria that all conditions must be met, and it has two conditions: When Impact is Critical and when Status is not Closed. This object is available in API version 62.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`

## Supported REST API Calls

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Usage

Use this object to query and manage Notification Conditions in your org. Client applications can create, update, delete, or query records associated with Notification Condition via the API.

## Fields

### CreatedById

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort
-   **Description**: The ID of the user who created this record.
-   **Relationship Name**: CreatedBy
-   **Relationship Type**: Lookup
-   **Refers To**: User

### CreatedDate

-   **Type**: datetime
-   **Properties**: Create, Defaulted on create, Filter, Sort
-   **Description**: The date and time on which this record is created.

### FieldName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The field on which a condition for notification applies.

### Id

-   **Type**: id
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: The ID of this Notification Condition.

### IsDeleted

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the notification condition is deleted or not.
-   **Default value**: `false`

### LastModifiedById

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort
-   **Description**: The ID of the user who last modified this record.
-   **Relationship Name**: LastModifiedBy
-   **Relationship Type**: Lookup
-   **Refers To**: User

### LastModifiedDate

-   **Type**: datetime
-   **Properties**: Create, Defaulted on create, Filter, Sort
-   **Description**: The date and time on which this record was last modified.

### ManageableState

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Indicates the manageable state of the specified component that is contained in a package.
-   **Possible values**:

    -   `beta`—Managed-Beta
    -   `deleted`—Managed-Proposed-Deleted
    -   `deprecated`—Managed-Proposed-Deprecated
    -   `deprecatedEditable`—SecondGen-Installed-Deprecated
    -   `installed`—Managed-Installed
    -   `installedEditable`—SecondGen-Installed-Editable
    -   `released`—Managed-Released
    -   `unmanaged`—Unmanaged

### NtfcnCriteriaId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The criteria for which a condition is applied. This field is a relationship field.
-   **Relationship Name**: NtfcnCriteria
-   **Relationship Type**: Lookup
-   **Refers To**: NtfcnCriteria

### Operator

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The field operator on which a condition for notification applies.
-   **Possible values**:

    -   `Contains`—5
    -   `DoesNotContain`—7
    -   `Equals`—0
    -   `GreaterOrEqual`—2
    -   `GreaterThan`—1
    -   `IsUpdated`—9
    -   `LessOrEqual`—4
    -   `LessThan`—3
    -   `NotEqual`—6
    -   `StartsWith`—8

### SequenceNumber

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The sequence number of the condition in the multichannel object notification criteria.

### SystemModstamp

-   **Type**: datetime
-   **Properties**: Defaulted on create, Filter, Sort
-   **Description**: The date and time when this record was last modified by an automated process.

### Value

-   **Type**: textarea
-   **Properties**: Create, Update
-   **Description**: The field value to which a condition for notification applies.

