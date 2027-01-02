---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3a5a65147ca8f3e4fc18b7aaeb6bf96e0f84218aacad7604c28fcbfaac63b98
title: Retrieve Sales Transaction API Errors (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/resources/connect-resources-retrieve-place-sales-transaction-error.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-retrieve-place-sales-transaction-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8255689830654a663dc3e5f3f07bad74d58a25d3ba1af2eb84988a7dc76b74a
products:
  - Revenue Cloud
---

# Retrieve Sales Transaction API Errors (GET)

Retrieve any asynchronous error details associated with a sales transaction request.

This API returns detailed error status and a retryable payload from [Place Sales Transaction API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_place_sales_transaction.htm) that runs asynchronously. Also, view any blocking errors that prevent a subrequest from persisting. This request doesn’t return any non-blocking warnings, such as configuration or tax warnings.

You can view the list of `rollbackedReferenceIds`, which shows synthetic or reference IDs that roll back when the batch fails.

## Resource


```nolang
connect/revenue/transaction-management/sales-transactions/actions/place/{trackerId}/errors
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/revenue/transaction-management/sales-transactions/actions/place/{16PRM0000004DBq}/errors
```

## Available Version

66.0

## HTTP Methods

GET

## Request Parameter for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`includeRetryable​Payload`|Boolean|Indicates whether to return a subset of the original Place Sales Transaction API payload errors (`true`) or not (`false`). The default value is `false`.|Optional|66.0|

## Response Body for GET

[Sales Transaction Async Error](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-place-sales-transaction-async-error-output.md)

