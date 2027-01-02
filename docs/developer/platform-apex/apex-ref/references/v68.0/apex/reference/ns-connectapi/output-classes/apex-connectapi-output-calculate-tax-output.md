---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8806f71a58b79558b45ab51266a35f767ac932c11fba45db26bf7fcbe66986a5
title: ConnectApi.CalculateTaxResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-calculate-tax-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-calculate-tax-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6706f060be21d8c53720072edb4dff77df807f0bc4c342ed3394eeed4cbf9955
products:
  - Salesforce Platform
---

# ConnectApi.CalculateTaxResponse

Shows the results of a tax calculation request.

Subclass of [ConnectApi.TaxTransactionResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-tax-transaction-output.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`adapterError`|[`ConnectApi.​ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)|Adapter error.|55.0|
|`status`|[`ConnectApi.TaxTransactionState`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapitaxtransactionstate)|Status of a tax transaction. Values are:<ul><li>`Committed`—Tax has been committed to the transaction.</li><li>`Uncommitted`—Tax hasn’t been committed to the transaction.</li></ul>|55.0|
|`taxEngineLogs`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​TaxEngine​LogResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-tax-engine-log-output.md)>|Tax engine logs.|55.0|
|`taxTransactionType`|[`ConnectApi.​TaxTransaction​Type`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapitaxtransactiontype)|Type of tax transaction. Values are:<ul><li>`Credit`—Transaction is a credit transaction.</li><li>`Debit`—Transaction is a debit transaction.</li><li>`Void`—Reserved for internal use in case of input. In case of output, this value specifies that the tax engine has voided the document that's mentioned as the `referenceDocumentCode` property value.</li></ul>|55.0|
|`taxType`|[`ConnectApi.CalculateTaxTypeRequest`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicalculatetaxtyperequest)|Type of tax calculation. Values are:<ul><li>`Actual`—Calculated tax represents the final taxed amount for the transaction.</li><li>`Estimated`—Calculated tax represents only an estimated value before the transaction is finalized.</li></ul>|55.0|

