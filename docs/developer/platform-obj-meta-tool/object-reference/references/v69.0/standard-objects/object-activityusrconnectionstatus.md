---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6389d635a97cda0e76bcc65c5949109333b774452f0cb8af34dcc80cfbd4713
title: ActivityUsrConnectionStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-activityusrconnectionstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-activityusrconnectionstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a693ba5f6a20d23672a02082a7504af9e06fcc0ed894809f697fc0946f0a189
products:
  - Salesforce Platform
---

# ActivityUsrConnectionStatus

Represents the status of the email connections for Einstein Activity Capture users. You can also see whether users accepted the required terms of service to capture emails.

## Version

Introduced in API version 54.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, enable Einstein Activity Capture in your org.

## Fields

### ConfigurationName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the Einstein Activity Capture configuration that the user is assigned to.

### ConnectivityStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The status of the user’s email connection.
- **Possible values:**
  - **ACTIVE** — ACTIVE
  - **DISABLED** — DISABLED
  - **INITIALIZING** — INITIALIZING
  - **NEEDSATTENTION** — NEEDSATTENTION
  - **NEEDSATTENTIONGLOBAL** — NEEDSATTENTIONGLOBAL
  - **NEEDSATTENTIONHYBRID** — NEEDSATTENTIONHYBRID
  - **PENDING** — PENDING
  - **PROCESSING** — PROCESSING

### ContactsSynced

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 59.0
- **Description:** The number of contacts synced after midnight between Salesforce and the user’s Microsoft or Google email account.

### EmailAddress

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The email address that’s used to capture and sync data between Salesforce and the user’s Microsoft or Google account.

### EventsSynced

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 59.0
- **Description:** The number of events synced after midnight between Salesforce and the user’s Microsoft or Google email account.

### ExternalId

- **Type:** id
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 56.0
- **Description:** This field is reserved for future use.

### GlobalOauthTermsState

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the user’s terms of service status. When emails are enabled for Einstein Activity Capture, each user must accept the terms of service.

This field is available only if you use an org-level OAuth 2.0 or a service account authentication method. In connection report CSV files downloaded from Einstein Activity Capture Status & Metrics, this field is labeled Global Auth User Email Consent Status.
- **Possible values:**
  - **ACCEPTED** — ACCEPTED
  - **DECLINED** — DECLINED
  - **PENDING** — PENDING

### IsTermsOfServiceAccepted

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the user has accepted the Einstein Activity Capture terms of service or not. When emails are enabled for Einstein Activity Capture, each user must accept the terms of service.

The default value is `false`.

This field is available only if you use a user-level authentication method. In connection report CSV files downloaded from Einstein Activity Capture Status & Metrics, this field is labeled User Auth Terms of Service Accepted.
- **Default value:** false

### RecommendedActionDescription

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 58.0
- **Description:** Recommended action to take when the user’s `ConnectivityStatus` is `NEEDSATTENTION`.

### RecommendedActionTitle

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 58.0
- **Description:** Reason for the user's `ConnectivityStatus` when the status is `NEEDSATTENTION`.

### UserId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the user.

### UserName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The username of the Einstein Activity Capture user.

### UserOnboardingStatus

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 59.0
- **Description:** The initial sync status when the user connects Salesforce with their external email account and syncs data for the first time.

Possible values are:

- `NOT_STARTED`
- `IN_PROGRESS`
- `NOT_CONFIGURED`
- `COMPLETE`
- `FAILED`

