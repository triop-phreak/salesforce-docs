---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0104b4e959a8f99ec9d5cd891eef597a99eaf754175986e52b1519926a8fcfa9
title: ConnectApi.BaseOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-base-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-base-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca912a138c32a6d777fa4e68bb75fd5115a43f421cacdc5f0b5a8e75cc710694
products:
  - Salesforce Platform
---

# ConnectApi.BaseOutputRepresentation

Base Order Management output class.

This class is abstract.

Superclass of:

-   [ConnectApi.AdjustOrderSummaryOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-adjust-order-summary-output.md)
-   [ConnectApi.BaseAsyncOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-base-async-output.md)
-   [ConnectApi.BaseInvoiceOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-base-invoice-output.md)
-   [ConnectApi.ConfirmHeldFOCapacityOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-confirm-held-f-o-capacity-output.md)
-   [ConnectApi.CreateCreditMemoOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-create-credit-memo-output.md)
-   [ConnectApi.CreateMultipleInvoicesFromChangeOrdersOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-create-multiple-invoices-from-change-orders-output.md)
-   [ConnectApi.CreateOrderPaymentSummaryOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-create-order-payment-summary-output.md)
-   [ConnectApi.EnsureFundsAsyncOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-ensure-funds-async-output.md)
-   [ConnectApi.EnsureRefundsAsyncOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-ensure-refunds-async-output.md)
-   [ConnectApi.FindRoutesWithFewestSplitsOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-find-routes-with-fewest-splits-output.md)
-   [ConnectApi.FindRoutesWithFewestSplitsUsingOCIOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-find-routes-with-fewest-splits-using-o-c-i-output.md)
-   [ConnectApi.FindRoutesWithFewestSplitsWithInventoryOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-find-routes-with-fewest-splits-with-inventory-output.md)
-   [ConnectApi.FulfillmentGroupOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-fulfillment-group-output.md)
-   [ConnectApi.FulfillmentOrderCancelLineItemsOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-fulfillment-order-cancel-line-items-output.md)
-   [ConnectApi.FulfillmentOrderInvoiceOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-fulfillment-order-invoice-output.md)
-   [ConnectApi.FulfillmentOrderOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-fulfillment-order-output.md)
-   [ConnectApi.GetFOCapacityValuesOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-get-f-o-capacity-values-output.md)
-   [ConnectApi.HoldFOCapacityOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-hold-f-o-capacity-output.md)
-   [ConnectApi.MultipleAsyncOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-multiple-async-output.md)
-   [ConnectApi.MultipleFulfillmentOrderInvoicesOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-multiple-fulfillment-order-invoices-output.md)
-   [ConnectApi.MultipleFulfillmentOrderOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-multiple-fulfillment-order-output.md)
-   [ConnectApi.OrderSummaryOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-summary-output.md)
-   [ConnectApi.PreviewCancelOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-preview-cancel-output.md)
-   [ConnectApi.PreviewReturnOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-preview-return-output.md)
-   [ConnectApi.ProductDetailsOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-details-output.md)
-   [ConnectApi.RankAverageDistanceOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-rank-average-distance-output.md)
-   [ConnectApi.RegisterGuestBuyerOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-register-guest-buyer-output.md)
-   [ConnectApi.ReleaseHeldFOCapacityOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-release-held-f-o-capacity-output.md)
-   [ConnectApi.ReturnItemsOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-return-items-output.md)
-   [ConnectApi.ReturnOrderItemSplitLineOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-return-order-item-split-line-output.md)
-   [ConnectApi.ReturnOrderOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-return-order-output.md)
-   [ConnectApi.SubmitCancelOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-submit-cancel-output.md)
-   [ConnectApi.SubmitReturnOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-submit-return-output.md)

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ErrorResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-error-response.md)>|Any errors that were returned.|48.0|
|`success`|Boolean|Indicates whether the transaction was successful.|48.0|

