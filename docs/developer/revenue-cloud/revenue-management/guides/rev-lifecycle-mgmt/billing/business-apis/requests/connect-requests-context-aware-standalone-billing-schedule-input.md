---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c64b4201a4f078abbf246ad2d39b40204069639e6e2bf50fba5ef92a3a47e0f1
title: Standalone Billing Schedule Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-context-aware-standalone-billing-schedule-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-context-aware-standalone-billing-schedule-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a95288e14851a5e08ff5c8dc8bcb8e366492ca5bcd018fbe7c00b6073d1a737
products:
  - Revenue Cloud
---

# Standalone Billing Schedule Input

Input representation of the request to create a billing schedule based on transaction details. This representation includes the transaction and context service details.

The Create Standalone Billing Schedules (POST) API uses the StandaloneBillingContext context definition to hydrate the context of the transaction. The context definition includes these mappings.

-   The TransactionMapping maps the fields of the transaction to the attributes of the Transaction node.
-   The BSGEntitiesMapping maps the attributes of the Billing Schedule node, the Billing Schedule Group node, and Billing Schedule Group Relationship node to the fields of the corresponding Salesforce objects.

For the StandaloneBillingContext context definition to hydrate all the required data, transaction data for the mandatory context tags are required. Here are the topics that mention the mandatory and optional tags, sample transaction details, and sample payloads for various types of transactions.

-   [One-Time New Sale Transaction](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-billing-schedule-input-for-one-time-new-sale.md)
-   [Term-Defined New Sale Transaction](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-billing-schedule-input-for-termed-new-sale.md)
-   [Evergreen New Sale Transaction](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-billing-schedule-input-for-evergreen-new-sale.md)
-   [New Sale Transaction With Bundled Products](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-billing-schedule-input-for-bundled-products-new-sale.md)
-   [New Sale Transaction With Ramped Products](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-billing-schedule-input-for-ramps-new-sale.md)
-   [New Sale Transaction With Usage Products](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-billing-schedule-input-for-usage-new-sale.md)
-   [Amended Transaction](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-billing-schedule-input-for-amendment.md)
-   [Renewal Transaction](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-billing-schedule-input-for-renewal.md)
-   [Early Renewal Transaction](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-billing-schedule-input-for-early-renewal.md)
-   [Canceled Transaction](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-billing-schedule-input-for-cancellation.md)

## JSON Example


```nolang
{
  "transactionDetails": "{\"nodeName\": [{\"id\":\"801Az00000aynKZIAY\", \"businessSobjectType\": \"Order\"}]}",
  "transactionContextDetails": {
    "contextDefinitionName": "StandaloneBillingContext",
    "intraContextCustomMappingName": "CustomContextMapping",
    "readContextMappingName": "OrderTransactionMapping",
    "saveContextMappingName": "BSGEntitiesMapping"
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`transaction​ContextDetails`|[Standalone Billing Schedule Metadata Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-context-aware-standalone-billing-schedule-metadata-input.md)[]|Details of the context definition and its mappings that are used to hydrate the transaction data and save it in the appropriate Billing fields.|Required|64.0|
|`transaction​Details`|String|Input JSON data that includes the ID of the transaction record for which the billing schedule must be created and other additional transaction details. The API request supports a single mapping ID. You can send separate requests for line items and line details by using their respective mapping IDs. However, this approach can result in duplicate billing schedules for the same line items and line details.|Required|64.0|

-   **[One-Time New Sale Transaction](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-billing-schedule-input-for-one-time-new-sale.md)**  


    Understand the required values and key considerations before you create a billing schedule for a new sale transaction with the OneTime selling model type.

-   **[Term-Defined New Sale Transaction](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-billing-schedule-input-for-termed-new-sale.md)**  


    Understand the required values and key considerations before you create a billing schedule for a new sale transaction with the TermDefined selling model type.

-   **[Evergreen New Sale Transaction](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-billing-schedule-input-for-evergreen-new-sale.md)**  


    Understand the required values and key considerations before you create a billing schedule for a new sale transaction with the Evergreen selling model type.

-   **[New Sale Transaction With Bundled Products](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-billing-schedule-input-for-bundled-products-new-sale.md)**  


    Understand the required values and key considerations before you create a billing schedule for a new sale transaction with bundled products.

-   **[New Sale Transaction With Ramped Products](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-billing-schedule-input-for-ramps-new-sale.md)**  


    Understand the required values and key considerations before you create a billing schedule for a new sale transaction with ramped products.

-   **[New Sale Transaction With Usage Products](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-billing-schedule-input-for-usage-new-sale.md)**  


    Understand the required values and key considerations before you create a billing schedule for a new sale transaction with usage-based products.

-   **[Amended Transaction](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-billing-schedule-input-for-amendment.md)**  


    Learn how amendments update quantity, price, and end date in billing schedules along with delta-only price transactions and billing-frequency changes at the billing schedule level.

-   **[Renewal Transaction](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-billing-schedule-input-for-renewal.md)**  


    Create a renewal billing schedule for termed subscriptions that continues without a gap, starting the day after the current billing schedule group ends and running for the same term length.

-   **[Early Renewal Transaction](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-billing-schedule-input-for-early-renewal.md)**  


    Early Renewal ends the current term at an effective date and starts a renewed term to a new end date, creating two billing schedules in one request. The request creates a negative segment for the remaining original term and a positive segment for the renewal term.

-   **[Canceled Transaction](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-billing-schedule-input-for-cancellation.md)**  


    Cancel an entire billing schedule from a specified date. Specify only the cancellation date and billing schedule group identifier. The API computes the logic to split the cancellation across overlapping billing schedules and creates one cancel transaction per segment.


