---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7c063b1c7847b0cdda7dbf8c787899a111cb326239c9995f5b4ccaf9a51b38d
title: PrivacyRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-privacyrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-privacyrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4cbeb14e45eecb482bd30d11e7dc5a9fcc6d5baaee416862a4886e687c87dcb
products:
  - Salesforce Platform
---
# PrivacyRequest

See details and monitor the status of Data Subject Access Requests made in Privacy Center.

## Version

Introduced in API version 54.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is for Privacy Center customers with the ReadAllData or PrivacyDataAccess permissions.

## Fields

### CompletedDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the request was completed.

### DataSubjectEmail

- **Type:** email
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** Email address of the data subject.

### DueDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The date and time when the request is due.

### ExecutionStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 65.0
- **Description:** The execution status of the request.
- **Possible values:**
  - **completed** — completed
  - **in_progress** — in_progress — In Progress
  - **new** — new

### FirstName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** First name of the data subject.

### LastName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** Last name of the data subject.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Privacy Request.

### RelatedRecord

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The Data Subject Access Request (DSAR) or Right to Be Forgotten request (RTBF) record related to the request.

### StartedDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the request was started.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Represents the status of the request.
- **Possible values:**
  - **Approved** — Approved
  - **Cancelled** — Cancelled
  - **Completed** — Completed
  - **Created** — Created
  - **In Progress** — In Progress
  - **Rejected** — Rejected

### TargetRecord

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The record that is listed in the request.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Represents the type of request that was made.
- **Possible values:**
  - **DSAR** — DSAR
  - **GlobalOptOut** — GlobalOptOut
  - **RTBF** — RTBF

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PrivacyRequestFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [PrivacyRequestHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [PrivacyRequestOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [PrivacyRequestShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

## Usage

In API version 66.0 and later, users can click **New Privacy Request** to create privacy requests directly from the Privacy Requests page. This action supports Right to Be Forgotten (RTBF) request types. The New Privacy Request button uses a custom dialog based on search criteria defined in Setup. The standard New button uses the default record creation dialog. To streamline the user interface and avoid redundancy, hide the standard New button.

