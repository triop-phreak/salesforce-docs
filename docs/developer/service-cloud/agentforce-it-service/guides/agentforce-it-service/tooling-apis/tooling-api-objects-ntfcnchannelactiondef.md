---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3190f1c51972874a312e63e79f5cde95ea6932969c11b74cd436171f2ece0d92
title: NtfcnChannelActionDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/tooling-apis/tooling-api-objects-ntfcnchannelactiondef.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/tooling-api-objects-ntfcnchannelactiondef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b4406eb1d2ab890bc2a48d551b3671ebb883c7884b085d368a96a28d4742e2e
products:
  - Agentforce IT Service
---

# NtfcnChannelActionDef

Represents the actions associated with the definition of a notification that's configured for a specific object. For example, the Notification for Creation of Problems is a setup definition that applies to in-app and email notifications and the recipient user can take an action such as opening the record in Salesforce from within the notification. This object is available in API version 62.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`

## Supported REST API Calls

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Usage

Use this object to query and manage Notification Channel Action Definitions in your org. Client applications can create, update, delete, or query records associated with Notification Channel Action Definition via the API.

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

### Id

-   **Type**: id
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: The ID of this Notification Channel Action Definition.

### IsDeleted

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the notification channel action definition is deleted or not.
-   **Default value**: `false`

### Label

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The user-defined label of the action.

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

### NotificationActionName

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The developer name of the action.
-   **Possible values**:

    -   `UpdateRecord`—Update Record
    -   `ViewRecord`—View Record

### NtfcnChannelDefId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The notification channel for which the action is specified. This field is a relationship field.
-   **Relationship Name**: NtfcnChannelDef
-   **Relationship Type**: Lookup
-   **Refers To**: NtfcnChannelDef

### SystemModstamp

-   **Type**: datetime
-   **Properties**: Defaulted on create, Filter, Sort
-   **Description**: The date and time when this record was last modified by an automated process.

### TargetReference

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reference to the ID of the action target.

### TargetType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of action target such as a Slack URL, Salesforce URL, or a Microsoft Teams URL.
-   **Possible values**:

    -   `Portal`—PORTAL
    -   `Salesforce`—SALESFORCE

