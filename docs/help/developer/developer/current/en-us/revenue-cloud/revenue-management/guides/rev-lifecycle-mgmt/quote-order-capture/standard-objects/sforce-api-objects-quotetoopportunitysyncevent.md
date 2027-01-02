---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a7f715cd19c5f88c809b12bde07cdd0989287ee54aece92be4b36bbd84efa2b
title: QuoteToOpportunitySyncEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/standard-objects/sforce-api-objects-quotetoopportunitysyncevent.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-quotetoopportunitysyncevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4fb7a029c2ea54b359aa72c7810c0f3b173eb7c86454a0d3afe80a2e1ed0534b
products:
  - Revenue Cloud
---

# QuoteToOpportunitySyncEvent

Represents an asynchronous quote to opportunity synchronization event. It tracks whether the sync succeeded or failed and notifies associated subscribers upon completion. This object is available in API version XX.0 and later.

## Supported Calls

`create()`, `describeSObjects()`

## Fields

### CorrelationIdentifier

-   **Type**: string
-   **Properties**: Create, Nillable
-   **Description**: The caller-specified ID that matches this event to the originating request.

### ErrorCode

-   **Type**: string
-   **Properties**: Create, Nillable
-   **Description**: The error code returned when the sync fails. Null when Has Errors is False.

### ErrorMessage

-   **Type**: textarea
-   **Properties**: Create, Nillable
-   **Description**: The error message that explains why the sync failed. Null when Has Errors is False.

### HasErrors

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create
-   **Description**: Indicates whether the sync failed. True if the sync completed with errors or False if the sync succeeded.

The default value is `false`.

### OpportunityRecordId

-   **Type**: reference
-   **Properties**: Create, Nillable
-   **Description**: The ID of the Opportunity record being synced. Null if the sync fails before an Opportunity is associated.

This field is a relationship field.

-   **Relationship Name**: OpportunityRecord
-   **Refers To**: Opportunity

### QuoteRecordId

-   **Type**: reference
-   **Properties**: Create
-   **Description**: The ID of the Quote record synced to its related Opportunity.

This field is a relationship field.

-   **Relationship Name**: QuoteRecord
-   **Refers To**: Quote

### RequestIdentifier

-   **Type**: string
-   **Properties**: Create, Nillable
-   **Description**: The unique identifier for the request that triggered this sync event.

### RevenueTransactionErrLogId

-   **Type**: reference
-   **Properties**: Create, Nillable
-   **Description**: The ID of the Revenue Transaction Error Log record created when the sync fails. Null when Has Errors is False.

This field is a relationship field.

-   **Relationship Name**: RevenueTransactionErrLog
-   **Refers To**: RevenueTransactionErrorLog

