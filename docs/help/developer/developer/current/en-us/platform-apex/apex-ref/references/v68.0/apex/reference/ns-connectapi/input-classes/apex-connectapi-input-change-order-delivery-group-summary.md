---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e48ca5bce735fa6eb2965174938634196347b3e172e07cc6503442657e49d4e
title: ConnectApi.ChangeOrderDeliveryGroupSummaryInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-change-order-delivery-group-summary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-change-order-delivery-group-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d872c7d82125d8f36feca8134c45b8b3e7740f9ab946b8405d7ce8f1584594c
products:
  - Salesforce Platform
---

# ConnectApi.ChangeOrderDeliveryGroupSummaryInputRepresentation

A change to an order delivery group summary.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`changeType`|String|Whether a new order delivery group summary is being created or an existing summary is being updated. Valid values are New or Update.|Required|66.0|
|`orderDeliveryGroupSummary`|[SObject](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/sobject/apex-methods-system-sobject.md)|The order delivery group summary sObject representation that contains the changes for the Order Delivery Group Summary entity.|Required|66.0|
|`referenceId`|String|The unique reference ID for this order delivery group summary. This field is valid only if the Change Type value is New.|Optional|66.0|

