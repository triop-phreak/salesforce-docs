---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7e242b6da86ecbae4c31b1735a227f58133895fbf9606e17f19d486a9e9f163
title: ConnectApi.TaxTransactionResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-tax-transaction-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-tax-transaction-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e093dcc4b9ef942a1f4590c05176fc2b868f2aa2a38e6e8a2cb7314c9bf2a44c
products:
  - Salesforce Platform
---

# ConnectApi.TaxTransactionResponse

Tax transaction output representation

This class is abstract.

Superclass of [ConnectApi.CalculateTaxResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-calculate-tax-output.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`addresses`|[`ConnectApi.​TaxAddresses​Response`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-addresses-output.md)|The Ship From, Ship To, and Sold To addresses used during tax calculation.|55.0|
|`amountDetails`|[`ConnectApi.​TaxAmount​DetailsResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-tax-amount-details-output.md)|Information about tax amount values on the line item.|55.0|
|`currencyIsoCode`|String|Three-letter ISO 4217 currency code associated with the payment group record.|55.0|
|`description`|String|Information about whether the tax transaction failed or was successful.|55.0|
|`documentCode`|String|Document code.|55.0|
|`effectiveDate`|Datetime|The date that tax is applied to the taxed entity.|55.0|
|`lineItems`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​LineItem​Response`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-line-item-output.md)>|A list of line items on which tax was calculated.|55.0|
|`referenceDocumentCode`|String|The original document code. Used in case of subsequent transactions such as credit tax.|55.0|
|`referenceEntityId`|String|ID of the reference entity used during tax calculation.|55.0|
|`taxTransactionId`|String|ID of the tax transaction.|55.0|
|`transactionDate`|Datetime|The date that the tax transaction occurred.|55.0|

