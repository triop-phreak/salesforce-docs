---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 805222d10cfb2f7b0a00424a04d7d2d38a74d1e5736d93a8851331fe0e1abe4a
title: PartnerNetworkRecordConnection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-partnernetworkrecordconnection.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnernetworkrecordconnection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0dd3ca4b53dc6da19d8c45c9a80a6d5417a461e7f84db121a6797d8c4b2c6f65
products:
  - Salesforce Platform
---
# PartnerNetworkRecordConnection

Represents a record shared between Salesforce organizations using Salesforce to Salesforce.

## Version

Introduced in API version 10.0.

## Supported Calls

`create()`, `query()`

## Special Access Rules
- As of Winter ’21 and later, only authenticated internal and external users can access this object.

## Fields

### ConnectionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the connection a record is shared with.
- **Relationship name:** Connection
- **Relationship type:** relationship
- **Refers to:** [PartnerNetworkConnection](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnernetworkconnection.html)

### EndDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Date that sharing of the record was stopped.

### LocalRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the shared record.
- **Relationship name:** LocalRecord
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Attachment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attachment.html), [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html), [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), CustomEntityDataTemplate, [EmailMessage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailmessage.html), [FeedComment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-feedcomment.html), [FeedItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-feeditem.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), [OpportunityLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitylineitem.html), [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html), [Task](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-task.html)

### ParentRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the parent record of the shared record.
- **Relationship name:** ParentRecord
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html), [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), CustomEntityDataTemplate, [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html), [Task](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-task.html)

### PartnerRecordId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the shared record in the connection's organization.
- **Relationship name:** PartnerRecord
- **Relationship type:** polymorphic
- **Refers to:** [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), PartnerNetworkLeadStage, [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), PartnerNetworkOppStage, PartnerNetworkStage, [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), PartnerNetworkAccountStage, [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), PartnerNetworkContactStage, [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html), PartnerNetworkCaseStage, [Task](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-task.html), [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html), PartnerNetworkProductStage, [OpportunityLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitylineitem.html), CustomEntityData, [Attachment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attachment.html), [EmailMessage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailmessage.html), [FeedItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-feeditem.html), [FeedComment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-feedcomment.html)

### RelatedRecords

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** A comma-separated list of API names for child records to be shared with a parent record.

### SendClosedTasks

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Description:** Forwards closed tasks related to the shared record.
- **Default value:** false

### SendEmails

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Description:** Sends an email notifying the connection's representative that you have forwarded the record to them. Only new recipients of a record will receive a notification email.
- **Default value:** false

### SendOpenTasks

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Description:** Forwards open tasks related to the shared record.
- **Default value:** false

### StartDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Date that the shared record was accepted.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The status of the shared record. One of the following values:
- **Possible values:**
  - **Active (received)** — Active (received)
  - **Active (sent)** — Active (sent)
  - **Connected** — Connected
  - **Inactive** — Inactive
  - **Inactive (converted)** — Inactive (converted)
  - **Inactive (deleted)** — Inactive (deleted)
  - **Pending (sent)** — Pending (sent)

## Usage

When you create a PartnerNetworkRecordConnection, you forward a record to a connection.

**note:** Attempting to forward a record from an object to which the connection is not subscribed results in an `Invalid Partner Network Status` error.

When you delete a PartnerNetworkRecordConnection, you stop sharing a record with a connection.

- To share a record, use the following fields: `LocalRecordID` and `ConnectionId`
- To share a child of a parent record, use the following fields: `LocalRecordID`, `ConnectionId`, and `ParentRecordID`
- To share a child of a parent record and its child records, use the following fields: `LocalRecordID`, `ConnectionId`, `ParentRecordID`, and `RelatedRecords`

If the organization does not have Salesforce to Salesforce enabled, the PartnerNetworkRecordConnection object is not available, and you can’t access it using the API.

