---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25aa54c4a702bdad325ca4c310673b3503ae38671b47007a62442b4d2db1146a
title: ConnectApi.ChangeOrderItemSummaryInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-change-order-item-summary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-change-order-item-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3cee8d4eea8fc24166da007f7cd84f9633091120c890c76c9da8b09ed65021b
products:
  - Salesforce Platform
---

# ConnectApi.ChangeOrderItemSummaryInputRepresentation

A change to an order item summary.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`changeType`|String|Whether a new order item summary is being created or an existing summary is being updated. Valid values are New or Update.|Required|66.0|
|`orderItemSummary`|[SObject](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/sobject/apex-methods-system-sobject.md)|The order item summary sObject representation that contains the changes for the Order Item Summary entity.|Required|66.0|
|`referenceId`|String|The unique reference ID for this order item summary. This field is valid only if the Change Type value is New.|Optional|66.0|

