---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 37b517610b7f2f80ceca34e5e0fd0dfdb538f19e01f376f227a95d57af49ec1a
title: ConnectApi.TaxTransactionRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-tax-transaction.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-tax-transaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5aeb095a4ebcf9bf60185e3adb8568872716b606765e9d58ea4555752d64998e
products:
  - Salesforce Platform
---

# ConnectApi.TaxTransactionRequest

Information about the tax transaction sent to the tax adapter as part of a tax calculation request.

This class is abstract.

Superclass of [ConnectApi.CalculateTaxRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-calculate-tax.md).

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`addresses`|[`ConnectApi.​TaxAddresses​Request`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-addresses.md)|Addresses, including the Bill To address, Ship From address, Ship to address, and Sold To address.|Optional|55.0|
|`currencyIsoCode`|String|Three-letter ISO 4217 currency code associated with the payment group record.|Optional|55.0|
|`customerDetails`|[`ConnectApi.​TaxCustomer​DetailsRequest`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-customer-details.md)|Customer details for the tax calculation.|Optional|55.0|
|`description`|String|Information about whether the tax transaction failed or was successful.|Optional|55.0|
|`documentCode`|String|Document code.|Optional|55.0|
|`effectiveDate`|Datetime|The date that tax is applied to the taxed entity.|Required|55.0|
|`lineItems`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​TaxLine​ItemRequest`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-line-item.md)>|The line items on which tax was calculated.|Required|55.0|
|`referenceDocumentCode`|String|The original document code. Used in case of subsequent transactions such as credit tax.|Optional|55.0|
|`referenceEntityId`|String|ID of the reference entity used during tax calculation.|Optional|55.0|
|`transactionDate`|Datetime|The date that the tax transaction occurred.|Optional|53.0|

