---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2a137c3482a1e0fd203feb15315d32ab485b2dcefa098c83455b20da35154a2
title: RepossessionNoticeLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/objects/sforce-api-objects-repossessionnoticelog.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-repossessionnoticelog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8faff23ee6ba97beeeeffefe6ca5643f3317b9902dc2a6545229988dcd8711b8
products:
  - Automotive
---

# RepossessionNoticeLog

Represents a log entry that records a legal notice issued to a borrower during the repossession process. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `BusinessKey`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: A composite key combining notice type, related item, recipient, and delivery channel to prevent duplicate notices being logged for the same combination.

### `CollectionPlanId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The collection plan associated with this notice. This field is a relationship field.
-   **Relationship Name**: CollectionPlan
-   **Relationship Type**: Lookup
-   **Refers To**: CollectionPlan

### `ContentDocumentId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The generated notice document attached to this record, typically the PDF that was sent to the recipient. This field is a relationship field.
-   **Relationship Name**: ContentDocument
-   **Relationship Type**: Lookup
-   **Refers To**: ContentDocument

### `DeliveryChannel`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The channel through which the notice was actually delivered.

### `DeliveryConfirmationTimestamp`

-   **Type**: dateTime
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date and time at which delivery of the notice was confirmed.

### `DeliveryStatus`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The delivery outcome of the notice.

### `ExternalReferenceId`

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The identifier assigned to this notice by the external system that delivered it.

### `FinancialAccountId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The financial account associated with this notice. This field is a relationship field.
-   **Relationship Name**: FinancialAccount
-   **Relationship Type**: Lookup
-   **Refers To**: FinancialAccount

### `NoticeType`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The type of legal notice represented by this log entry.

### `RecipientId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The borrower who received the notice, such as a Contact for individual borrowers or an Account for business borrowers. This field is a relationship field.
-   **Relationship Name**: Recipient
-   **Relationship Type**: Lookup
-   **Refers To**: Account Contact

### `RelatedItemId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The collection plan or financial account this notice was issued against. This field is a relationship field.
-   **Relationship Name**: RelatedItem
-   **Relationship Type**: Lookup
-   **Refers To**: CollectionPlan FinancialAccount

### `RepossessionNoticeRuleId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The repossession notice rule associated with the repossession notice log. This field is a relationship field.
-   **Relationship Name**: RepossessionNoticeRule
-   **Relationship Type**: Lookup
-   **Refers To**: RepossessionNoticeRule

### `RepossessionReason`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of reason for initiating the repossession, such as delinquency, lease end, or voluntary surrender.

### `SourceSystemName`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the external system that delivered this notice, such as the customer's email platform or postal service provider.

