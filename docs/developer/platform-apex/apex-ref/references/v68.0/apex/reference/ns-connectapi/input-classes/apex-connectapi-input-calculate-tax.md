---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7cf4e8eb1133e18166e5d61aeaba1383339981326b0db586b2fa3042a7f466a8
title: ConnectApi.CalculateTaxRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-calculate-tax.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-calculate-tax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88365e2cba697a106874c0fba14b07173cb509eb640de10076623fcb2b94317c
products:
  - Salesforce Platform
---

# ConnectApi.CalculateTaxRequest

Request to sent through the tax adapter to the external tax engine. Inputs with a `TaxTransactionType` of Debit represent a tax calculation request. Inputs with a `TaxTransactionType` of Credit represent a tax cancellation request.

Subclass of [ConnectApi.TaxTransactionRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-tax-transaction.md).

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`isCommit`|Boolean|Commits the transaction for tax calculation.|Required|55.0|
|`isHeaderTaxRequested`|Boolean|Indicates whether header tax is enabled in the tax engine (`true`) or not (`false`).|Optional|66.0|
|`shouldVoidTax`|Boolean|Indicates whether to void the tax transaction associated with a document that's mentioned as the `referenceDocumentCode` property value with `taxType`property value as `Actual` and `isCommit` property value set to `true`.<br/>Keep these considerations in mind when you use this property.<br/> <ul><li>If the `shouldVoidTax` property value is set to `true`, then the operation returns a response with `documentCode` property value updated to `referenceDocumentCode` property value that was originally sent in the request payload. The response also includes the `taxTransactionType` property value as `Void`. This indicates that the document specified in the `referenceDocumentCode` property value is voided.</li><li>If document is locked or you can't void the tax transaction for any reason, then you can use the Tax Calculation request to perform another transaction such as a Credit Tax request. In this scenario, the response includes the `documentCode` property value that was sent in the request payload.</li><li>If the document that's mentioned in the `referenceDocumentCode` property value isn't available in the tax engine, then an error response occurs with [ResultCode](https://developer.salesforce.com/docs/platform/apex-ref/ns-commercetax/resultcode/apex-enum-commercetax-resultcode.md) value as `ReferenceDocumentCodeMissing`.</li></ul>|Optional|65.0|
|`taxEngineId`|String|ID of the Salesforce tax engine entity used to represent the external tax engine.|Required|55.0|
|`taxTransactionType`|[`ConnectApi.​TaxTransaction​Type`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapitaxtransactiontype)|Type of tax transaction. Values are:<ul><li>`Credit`—Transaction is a credit transaction.</li><li>`Debit`—Transaction is a debit transaction.</li><li>`Void`—Reserved for internal use in case of input. In case of output, this value specifies that the tax engine has voided the document that's mentioned as the `referenceDocumentCode` property value.</li></ul>|Required|55.0|
|`taxType`|[`ConnectApi.CalculateTaxTypeRequest`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicalculatetaxtyperequest)|Type of tax calculation. Values are:<ul><li>`Actual`—Calculated tax represents the final taxed amount for the transaction.</li><li>`Estimated`—Calculated tax represents only an estimated value before the transaction is finalized.</li></ul>|Required|55.0|

