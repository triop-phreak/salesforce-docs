---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0410a2fec05f54fa81e8d1d364b70b967f6ebe0a6cbcac9b6f8c4cb3933b6ad
title: CaseComment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-casecomment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-casecomment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e580ec8501a387d74fb13cbc3b3586e67535f4145f9bd5f5e220d45e0094de1
products:
  - Salesforce Platform
---

# CaseComment

Represents a comment that provides additional information about the associated Case.

**note:** If you're importing CaseComment data and must set the value for an audit field, such as `CreatedDate`, contact Salesforce. Record id's can't delete CaseComments entities when calling the Database.delete() Apex method or its analogous SOAP API. Audit fields are automatically updated during API operations unless you request to set these fields yourself.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CommentBody

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Text of the CaseComment. The maximum size of the comment body is 4,000 bytes. Label is **Body**.

### CommentBodyRichtext

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 63.0

### ConnectionReceivedId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 16.0
- **Description:** ID of the PartnerNetworkConnection that shared this record with your organization. This field is available if you enabled Salesforce to Salesforce.
- **Relationship name:** ConnectionReceived
- **Relationship type:** relationship
- **Refers to:** [PartnerNetworkConnection](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnernetworkconnection.html)

### ConnectionSentId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 16.0
- **Description:** ID of the PartnerNetworkConnection that you shared this record with. This field is available if you enabled Salesforce to Salesforce. This field is supported using API versions earlier than 15.0. In all other API versions, this field’s value is null. You can use the new PartnerNetworkRecordConnection object to forward records to connections.
- **Relationship name:** ConnectionSent
- **Relationship type:** relationship
- **Refers to:** [PartnerNetworkConnection](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnernetworkconnection.html)

### CreatorFullPhotoUrl

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 26.0
- **Description:** URL of the user’s profile photo from the feed. Chatter Answers must be enabled to view this field.

### CreatorName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 26.0
- **Description:** Name of the user who posted the question or reply. Only the first name of internal users (agents) appears to portal users in the feed. Chatter Answers must be enabled to view this field.

### CreatorSmallPhotoUrl

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 26.0
- **Description:** URL of the user’s thumbnail photo from the feed. Chatter Answers must be enabled to view this field.

### IsNotificationSelected

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Group, Sort, Update
- **Introduced:** API version 43.0
- **Description:** Indicates whether an email notification is sent to the case contact when a CaseComment is created or updated. When this field is queried, it always returns null.

This field is available only when the `Enable Case Comment Notification to Contacts` setting is enabled on the Support Settings page in Setup. To send email notifications for CaseComment, you must use the `EmailHeader triggerUserEmail`.
- **Default value:** false

### IsPublished

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the CaseComment is visible to customers in the Self-Service portal (`true`) or not (`false`). Label is **Published**. This is the only CaseComment field that can be updated via the API.
- **Default value:** false

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the parent Case of the CaseComment.

This is a relationship field.
- **Relationship name:** Parent
- **Relationship type:** relationship
- **Refers to:** [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html)

## Usage

In the Salesforce user interface, comments are entered by a User working on a Case. All users have access to create and view CaseComment in the Salesforce user interface and when using the API. In the API, CaseComment records can't be modified after insertion unless the user has the “Modify All Records” object-level permission for Cases or the “Modify All Data” permission. If not, users can only update the `IsPublished` field, and can't delete CaseComment.

