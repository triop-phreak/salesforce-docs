---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7847120ceb8de7812ccd8572a836af098d513cf2cbd66d532818d4b36d513225
title: ConnectApi.ChangeItemOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-change-item-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-change-item-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2dfdf3212f0ae46cdd3e39f839c74bbb25b9de902bca0269130a4e27c048c5da
products:
  - Salesforce Platform
---

# ConnectApi.ChangeItemOutputRepresentation

The financial changes resulting from a change to one or more OrderItemSummaries. Most of the values represent the deltas of the values on the associated OrderSummary. The sign of each value is the opposite of the corresponding value on a change order record. For example, a discount is a positive value here and a negative value on a change order record.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`grandTotal​Amount`|Double|Change to the GrandTotalAmount field.|48.0|
|`totalAdjDelivery​AmtWithTax`|Double|Change to the TotalAdjDeliveryAmtWithTax field.|49.0|
|`totalAdjDist​AmountWithTax`|Double|Change to the TotalAdjDistAmountWithTax field.|49.0|
|`totalAdjProduct​AmtWithTax`|Double|Change to the TotalAdjProductAmtWithTax field.|49.0|
|`totalAdjusted​DeliveryAmount`|Double|Change to the TotalAdjustedDeliveryAmount field.|48.0|
|`totalAdjusted​DeliveryTaxAmount`|Double|Change to the TotalAdjustedDeliveryTaxAmount field.|48.0|
|`totalAdjusted​ProductAmount`|Double|Change to the TotalAdjustedProductAmount field.|48.0|
|`totalAdjusted​ProductTaxAmount`|Double|Change to the TotalAdjustedProductTaxAmount field.|48.0|
|`totalAdjustment​DistributedAmount`|Double|Change to the TotalAdjustmentDistributedAmount field.|48.0|
|`totalAdjustment​DistributedTaxAmount`|Double|Change to the TotalAdjustmentDistributedTaxAmount field.|48.0|
|`totalAmount`|Double|Change to the TotalAmount field.|48.0|
|`totalExcess​FundsAmount`|Double|Amount of excess funds available on the OrderPaymentSummaries related to the OrderSummary. It is equal to the captured amount that is owed as a refund but is not associated with an invoice or credit memo. Excess funds normally occur when order items are canceled before fulfillment but after payment has been captured. This situation is not common in the US, where funds are normally authorized but not captured until the fulfillment process begins. This value includes all current excess funds related to the OrderSummary, not only the funds related to the current change.|48.0|
|`totalFeeAmount`|Double|Total amount of the fees charged for the change.|57.0|
|`totalFeeTaxAmount`|Double|Total amount of tax on the fees charged for the change.|57.0|
|`totalRefundable​Amount`|Double|Total amount available to be refunded. It is the sum of the excess funds and any outstanding change order grand total amounts that apply to post-fulfillment changes. This value includes all current refundable amounts related to the OrderSummary, not only the amount related to the current change.|48.0|
|`totalRequired​FundsAmount`|Double|The required funds associated with added order items.|54.0|
|`totalTaxAmount`|Double|Change to the TotalTaxAmount field.|48.0|

**See Also**  


-   [ConnectApi.PreviewCancelOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-preview-cancel-output.md)
-   [ConnectApi.PreviewReturnOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-preview-return-output.md)
-   [ConnectApi.SubmitCancelOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-submit-cancel-output.md)
-   [ConnectApi.SubmitReturnOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-submit-return-output.md)

