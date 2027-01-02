---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c759d2a3b83a81c21ff63968d44733feb6e078827dd0417dbb5cd66b804202a
title: ConnectApi.CreditMemoUnapplyInputRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-credit-memo-unapply.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-credit-memo-unapply.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dea14d9b5f9f1c5122f43ef621973cf8adc2662cb559c9eb045b9a8d3dfe1079
products:
  - Revenue Cloud
---

# ConnectApi.CreditMemoUnapplyInputRequest

Input representation of the request to unapply a credit memo from an invoice.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`creditMemoInvApplicationId`|String|ID of the credit memo invoice application.|Required|62.0|
|`description`|String|Explanation or reason for unapplying the credit memo.|Optional|62.0|
|`effectiveDate`|String|Effective date for the credit memo.|Optional|62.0|

