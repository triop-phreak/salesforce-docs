---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 149d3b3d1043ec53327cf6b31c4c33794aabc8bfe72c53ab120a564336773385
title: QuoteToOpportunitySyncEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-quotetoopportunitysyncevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quotetoopportunitysyncevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16beabe7cafd0311804b3ba12d32e843d507c11cc0aaf52271ae472087efda60
products:
  - Salesforce Platform
---
# QuoteToOpportunitySyncEvent

Represents an asynchronous quote to opportunity synchronization event. It tracks whether the sync succeeded or failed and notifies associated subscribers upon completion.

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `describeSObjects()`

## Fields

### CorrelationIdentifier

- **Type:** string
- **Properties:** Create, Nillable
- **Description:** The caller-specified ID that matches this event to the originating request.

### ErrorCode

- **Type:** string
- **Properties:** Create, Nillable
- **Description:** The error code returned when the sync fails. Null when Has Errors is False.

### ErrorMessage

- **Type:** textarea
- **Properties:** Create, Nillable
- **Description:** The error message that explains why the sync failed. Null when Has Errors is False.

### HasErrors

- **Type:** boolean
- **Properties:** Create, Defaulted on create
- **Description:** Indicates whether the sync failed. True if the sync completed with errors or False if the sync succeeded.

The default value is `false`.

### OpportunityRecordId

- **Type:** reference
- **Properties:** Create, Nillable
- **Description:** The ID of the Opportunity record being synced. Null if the sync fails before an Opportunity is associated.

This field is a relationship field.
- **Relationship name:** OpportunityRecord
- **Relationship type:** relationship
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

### QuoteRecordId

- **Type:** reference
- **Properties:** Create
- **Description:** The ID of the Quote record synced to its related Opportunity.

This field is a relationship field.
- **Relationship name:** QuoteRecord
- **Relationship type:** relationship
- **Refers to:** [Quote](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quote.html)

### RequestIdentifier

- **Type:** string
- **Properties:** Create, Nillable
- **Description:** The unique identifier for the request that triggered this sync event.

### RevenueTransactionErrLogId

- **Type:** reference
- **Properties:** Create, Nillable
- **Description:** The ID of the Revenue Transaction Error Log record created when the sync fails. Null when Has Errors is False.

This field is a relationship field.
- **Relationship name:** RevenueTransactionErrLog
- **Relationship type:** relationship
- **Refers to:** [RevenueTransactionErrorLog](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-revenuetransactionerrorlog.html)

