---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02641387377fc4d4a8ab4b58b69d8ce9223019162441cf2bbcdfabcc25c7e24b
title: ConnectApi.CreditMemoLineUnapplyInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-credit-memo-line-unapply.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-credit-memo-line-unapply.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49197bc1a81f946a75b87729d15f7dc35e5e9e24efeb0060e4db474341b35611
products:
  - Revenue Cloud
---

# ConnectApi.CreditMemoLineUnapplyInput

Input representation of the details of the request to unapply a credit memo line from an invoice line.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`creditMemoLineInvoiceLineId`|String|ID of the credit memo line invoice line record.|Required|62.0|
|`description`|String|Explanation or reason for unapplying the credit memo line.|Optional|62.0|
|`effectiveDate`|String|Effective date for the credit memo line.|Optional|62.0|

