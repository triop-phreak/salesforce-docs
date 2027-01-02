---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f6576a41d82edafc661a892a9e92d3f813b917446ff8c742a5bda7aba3a581a
title: ConnectApi.CreditDetailsApplyInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-credit-memo-line-application.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-credit-memo-line-application.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f54b64dd9d3032544dcfe6f1fdf80267e5bfa06ebba712c4a8d776a0ce2a60b2
products:
  - Revenue Cloud
---

# ConnectApi.CreditDetailsApplyInput

Input representation of the request to specify one or more applications to apply a credit memo line for, with each application representing an invoice line.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`appliedAmount`|Double|Credit amount to be applied to the invoice line.|Required|62.0|
|`description`|String|Explanation or reason for applying the credit memo line.|Optional|62.0|
|`effectiveDate`|String|Effective date for the credit memo line.|Optional|62.0|
|`invoiceLineId`|String|ID of the invoice line record to apply the credit for.|Required|62.0|

