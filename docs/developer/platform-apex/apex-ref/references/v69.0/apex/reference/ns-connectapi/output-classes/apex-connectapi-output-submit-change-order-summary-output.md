---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1d67cfbb980e78efdd8f8c5c731d049e3328052f44299c9341e1999f3bd6da7
title: ConnectApi.SubmitChangeOrderSummaryOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-submit-change-order-summary-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-submit-change-order-summary-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc0e1f5c0626e9f22d9ddb9b5e6204bf6e62584671a57916dfe7573198544367
products:
  - Salesforce Platform
---

# ConnectApi.SubmitChangeOrderSummaryOutputRepresentation

ID of the change order created for a submit change order summary action, and a set of its financial values.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-base-output.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`changeBalances`|[`ConnectApi.​ChangeItem​OutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-change-item-output.md)|The financial values for the change Order Summary action.|66.0|
|`orderSummaryId`|String|The ID of the OrderSummary.|66.0|
|`preFulfillmentChangeOrderId`|String|The pre fulfillment change order ID that holds the financial changes applicable to the modified order. When the change is non-financial, this value is always null. Use this change order to create a credit memo.|66.0|

