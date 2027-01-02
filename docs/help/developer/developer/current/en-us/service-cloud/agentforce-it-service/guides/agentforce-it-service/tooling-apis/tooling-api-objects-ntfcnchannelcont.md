---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01065495cc8ed8acc77414b9cb81e7e9779960af3183aead337151701b064207
title: NtfcnChannelCont
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/tooling-apis/tooling-api-objects-ntfcnchannelcont.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/tooling-api-objects-ntfcnchannelcont.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75c9a88cc8700d52de96790b074fc0c1f3ecd30359512edd046212cfce1b6044
products:
  - Agentforce IT Service
---

# NtfcnChannelCont

Represents the content associated with the definition of a notification that's configured for a specific object. For example, the Notification for Creation of Problems is a setup definition that applies to in-app and email notifications and the admin can configure the content such as the notification title and body. This object is available in API version 62.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`

## Supported REST API Calls

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Usage

Use this object to query and manage Notification Channel Contents in your org. Client applications can create, update, delete, or query records associated with Notification Channel Content via the API.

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

### EmailTemplateId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The email template related to the notification when channel type is Email. This field is a relationship field.
-   **Relationship Name**: EmailTemplate
-   **Relationship Type**: Lookup
-   **Refers To**: EmailTemplate

### Id

-   **Type**: id
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: The ID of this Notification Channel Content.

### IsDeleted

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the notification channel content is deleted or not.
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

### MessageBody

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The body of the notification message configured for the content.

### MessageTitle

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The title of the notification message configured for the content.

### NtfcnChannelDefId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The notification channel for which the content is specified. This field is a relationship field.
-   **Relationship Name**: NtfcnChannelDef
-   **Relationship Type**: Lookup
-   **Refers To**: NtfcnChannelDef

### SystemModstamp

-   **Type**: datetime
-   **Properties**: Defaulted on create, Filter, Sort
-   **Description**: The date and time when this record was last modified by an automated process.

