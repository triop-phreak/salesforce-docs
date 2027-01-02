---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f982a2e430b5205d238ba08f0035855f7dd66567b067927b70b3a76ad58fbb8
title: ConnectApi.SubmitCartToExchangeOrderOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-submit-cart-to-exchange-order-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-submit-cart-to-exchange-order-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6e3a1837515dabbda485f3c7258b1d66efe9b2eff082cad19be5b58a7ec78e2
products:
  - Salesforce Platform
---

# ConnectApi.SubmitCartToExchangeOrderOutputRepresentation

Exhange order summary resulting from a submit cart to exchange order action.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`balanceStateExchangeWebCart`|[`ConnectApi.BalanceStatePreviewOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-balance-state-preview-output.md)|The balance state preview for the exchange web cart.|Big, 61.0|
|`balanceStateOriginalOrderSummary`|[`ConnectApi.BalanceStatePreviewOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-balance-state-preview-output.md)|The balance state preview for the original order summary.|Big, 61.0|
|`balanceStateReturnOrder`|[`ConnectApi.BalanceStatePreviewOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-balance-state-preview-output.md)|The balance state preview for the return order.|Big, 61.0|
|`changeBalances`|[`ConnectApi.ChangeItemOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-change-item-output.md)|Change order financial values for a preview order action.|Big, 60.0|
|`errors`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)>|Any errors that were returned.|Big, 60.0|
|`exchangeOrderSummaryId`|String|Exchange order summary ID.|Big, 60.0|
|`orderSummaryId`|String|ID of the order summary.|Big, 60.0|
|`success`|Boolean|Indicates whether the transaction was successful.|Big, 60.0|

