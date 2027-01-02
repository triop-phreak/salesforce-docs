---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd2638d649111ade456efc66a30f2eab078462c00de1f624c35d52c4f41f4668
title: ConnectApi.AdjustOrderSummaryOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-adjust-order-summary-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-adjust-order-summary-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef15f1f669b717fca0924d150a727c6168c827605f2e69e69fc1f6e4e103160f
products:
  - Salesforce Platform
---

# ConnectApi.AdjustOrderSummaryOutputRepresentation

Output representation of the financial changes for an adjust items action. For a preview action, these values are the expected output. For a submit action, these values are the actual output.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-base-output.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`changeBalances`|[`ConnectApi.​ChangeItem​OutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-change-item-output.md)|Expected (for preview) or actual (for submit) financial values for the price adjustment action. Most of the values match the change order values. If two change orders are returned, then these values combine them. The sign of a value in this output is the opposite of the corresponding value on a change order record. For example, a discount is a positive value in `changeBalances` and a negative value on a change order record.|49.0|
|`inFulfillment​ChangeOrderId`|String|ID of the change Order that holds the financial changes applicable to OrderItemSummary quantities that are in the process of being fulfilled. This change Order is only created for a request that specified an `allocatedItems​ChangeOrderType` of InFulfillment. For an adjustPreview call, this value is always null.|55.0|
|`orderSummaryId`|String|ID of the OrderSummary.|49.0|
|`postFulfillment​ChangeOrderId`|String|ID of the change Order that holds the financial changes applicable to OrderItemSummary quantities that have been fulfilled. For an adjustPreview call, this value is always null.|49.0|
|`preFulfillment​ChangeOrderId`|String|ID of the change Order that holds the financial changes applicable to OrderItemSummary quantities that have not been fulfilled. If the request specified an `allocatedItems​ChangeOrderType` of PreFulfillment, this change Order also includes the changes applicable to OrderItemSummary quantities that are in the process of being fulfilled. For an adjustPreview call, this value is always null.|49.0|

