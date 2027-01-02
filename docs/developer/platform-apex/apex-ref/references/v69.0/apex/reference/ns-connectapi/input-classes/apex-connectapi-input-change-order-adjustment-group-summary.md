---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2010996b69860b2ae959011250f8a857f335ca719133a9dc8af070a3ed39b743
title: ConnectApi.ChangeOrderAdjustmentGroupSummaryInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-change-order-adjustment-group-summary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-change-order-adjustment-group-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e02ec0caeaeb3ec1a9f08f7337607ba55aea629cd8b7512b72cfe4d320646c3
products:
  - Salesforce Platform
---

# ConnectApi.ChangeOrderAdjustmentGroupSummaryInputRepresentation

A change to an order adjustment group summary.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`changeType`|String|Whether a new order adjustment group summary is being created or an existing summary is being updated. Valid values are New or Update.|Required|66.0|
|`orderAdjustmentGroupSummary`|[SObject](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/sobject/apex-methods-system-sobject.md)|The order adjustment group summary sObject representation that contains the changes for the Order Adjustment Group Summary entity.|Required|66.0|
|`referenceId`|String|The unique reference ID for this order adjustment group summary. This field is valid only if the Change Type value is New.|Optional|66.0|

