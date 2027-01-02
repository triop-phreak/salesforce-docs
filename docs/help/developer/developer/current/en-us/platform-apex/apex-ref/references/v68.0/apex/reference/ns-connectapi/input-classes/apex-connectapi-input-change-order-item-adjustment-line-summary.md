---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7a5b99e067e3742a091171871d6046317719c0f881258c3c62ed4b279c1e5dd
title: ConnectApi.ChangeOrderItemAdjustmentLineSummaryInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-change-order-item-adjustment-line-summary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-change-order-item-adjustment-line-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15ef5b2363729a49ec72819bace59a7be62726940774e0ae3ab6a591a6c4d978
products:
  - Salesforce Platform
---

# ConnectApi.ChangeOrderItemAdjustmentLineSummaryInputRepresentation

A change to an order item adjustment line summary.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`changeType`|String|Whether a new order item adjustment line summary is being created or an existing summary is being updated. Valid values are New or Update.|Required|66.0|
|`orderItemAdjustmentLineSummary`|[SObject](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/sobject/apex-methods-system-sobject.md)|The order item adjustment line summary sObject representation that contains the changes for the Order Item Adjustment Line Summary entity.|Required|66.0|
|`referenceId`|String|The unique reference ID for this adjustment line summary. This field is valid only if the Change Type value is New.|Optional|66.0|

