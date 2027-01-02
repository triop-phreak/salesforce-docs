---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3040341c5bfdf95d62dc17c55e03956270ffd2528d523792856ee821e6c4ac4
title: ConnectApi.ChangeOrderItemTaxLineItemSummaryInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-change-order-item-tax-line-item-summary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-change-order-item-tax-line-item-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37c4c6b3601371a980f39d477c50d6b528933d2dc248114d1b46eef0f37d9478
products:
  - Salesforce Platform
---

# ConnectApi.ChangeOrderItemTaxLineItemSummaryInputRepresentation

A change to an order item tax line item summary.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`changeType`|String|Whether a new order item tax line item summary is being created or an existing summary is being updated. Valid values are New or Update.|Required|66.0|
|`orderItemTaxLineItemSummary`|[SObject](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/sobject/apex-methods-system-sobject.md)|The order item tax line item summary sObject representation that contains the changes for the Order Item Tax Line Summary entity.|Required|66.0|
|`referenceId`|String|The unique reference ID for this order tax line item summary. This field is valid only if the Change Type value is New.|Optional|66.0|

