---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3505599813f680c0f0fbc021008e231c8f69f74c43592d1decce3deac9bd6d7
title: ConnectApi.CreditInvoiceInputRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-credit-invoice.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-credit-invoice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e401a0b0a66aa5b8325639d5135d38ec3f68043b5a593840a57e685a7e00b47
products:
  - Revenue Cloud
---

# ConnectApi.CreditInvoiceInputRequest

Input representation of the details of the request to create a credit memo.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`description`|String|Description for the credit memo to be created.|Optional|62.0|
|`effective​Date`|String|Date when the credit memo takes effect.|Optional|62.0|
|`invoice​Lines`|List\<[ConnectApi.CreditInvoiceInvoiceLine](https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-credit-invoice-invoice-line.md)>|List of the invoice lines to be credited. The invoice line IDs must be related to the invoice ID specified in the API request. If invoice lines aren’t specified, the API request results in an error.|Required|62.0|
|`taxEffective​Date`|String|Date when the tax takes effect to recalculate the taxes.|Optional|62.0|
|`tax​Strategy`|`ConnectApi.TaxStrategyEnum`|Tax strategy to be applied across invoice lines. You can override the tax strategy at the individual invoice line level or at the tax line level.|Required|62.0|
|`type`|`ConnectApi.CreditMemoTypeEnum`|Type of credit memo to be created. Valid values are `Posted` and `Draft`. Specify `Draft` as a value in your request to create draft credit memos.|Optional|62.0|

tax​Strategy values:

-   `Ignore`—Specifies that the creation of tax lines must be ignored.
-   `ManualOverride`—Specifies that the provided tax values must be considered for taxes.
-   `CopyFromInvoiceLine`—Specifies that tax values must be copied from the invoice line.
-   `Calculate`—Specifies that tax must be calculated by using the API.

