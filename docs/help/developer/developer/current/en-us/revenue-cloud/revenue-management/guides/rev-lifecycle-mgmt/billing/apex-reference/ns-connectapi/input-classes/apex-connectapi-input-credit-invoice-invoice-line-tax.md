---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82b453eb421990925bb8b3dbab8c05903b730debf2acfca8e2ba49a1dca88632
title: ConnectApi.CreditInvoiceInvoiceLineTax
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-credit-invoice-invoice-line-tax.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-credit-invoice-invoice-line-tax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54ceacc36a6ab787f719427130402dd0d0a00a8222dccbc9d7bdf9e8b7a5c861
products:
  - Revenue Cloud
---

# ConnectApi.CreditInvoiceInvoiceLineTax

Input representation of the details of the tax lines to be created manually for the invoice line.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`taxAmount`|Double|Amount of tax to be applied related to this invoice line.|Required|62.0|
|`taxCode`|String|Tax code to be applied related to this invoice line to create the tax line.|Optional|62.0|
|`taxName`|String|Name of tax to be applied related to this invoice line.|Optional|62.0|
|`taxRate`|Double|Tax rate used to create the tax line.|Optional|62.0|

