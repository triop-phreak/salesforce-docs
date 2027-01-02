---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4ae1fbcbdefca43767daf5d2672847afdaeada031e9966afd58c6dd3702f3ca
title: ConnectApi.PreviewCartToExchangeOrderOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-preview-cart-to-exchange-order-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-preview-cart-to-exchange-order-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7741fcd73310b1999861cca738e04f2652ee7749473080251e50ce845673e59
products:
  - Salesforce Platform
---

# ConnectApi.PreviewCartToExchangeOrderOutputRepresentation

Expected change order financial values for the preview cart to exchange order action.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`balanceStateExchangeWebCart`|[`ConnectApi.BalanceStatePreviewOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-balance-state-preview-output.md)|The balance state preview for the exchange web cart.|Big, 61.0|
|`balanceStateOriginalOrderSummary`|[`ConnectApi.BalanceStatePreviewOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-balance-state-preview-output.md)|The balance state preview for the original order summary.|Big, 61.0|
|`balanceStateReturnOrder`|[`ConnectApi.BalanceStatePreviewOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-balance-state-preview-output.md)|The balance state preview for the return order.|Big, 61.0|
|`changeBalances`|[`ConnectApi.ChangeItemOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-change-item-output.md)|Change order financial values for a preview order action.|Big, 60.0|
|`errors`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)>|Any errors that were returned.|Big, 60.0|
|`orderSummaryId`|String|ID of the order summary.|Big, 60.0|
|`success`|Boolean|Indicates whether the transaction was successful.|Big, 60.0|

