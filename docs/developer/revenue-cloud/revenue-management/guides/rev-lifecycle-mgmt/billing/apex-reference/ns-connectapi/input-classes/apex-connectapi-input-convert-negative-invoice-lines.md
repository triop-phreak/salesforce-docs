---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69388b8210af2728d2e73bda5a519ff359d894113c9cb552ab1910029e3edccd
title: ConnectApi.ConvertNegativeInvoiceLinesInputRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-convert-negative-invoice-lines.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-convert-negative-invoice-lines.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1346a26b43531b01a0ab805c3087f3358035750994d7002050a85044e3c03d7
products:
  - Revenue Cloud
---

# ConnectApi.ConvertNegativeInvoiceLinesInputRequest

Input representation of the request details to convert a negative invoice line into a credit.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`description`|String|Description stamped on the credit memo that’s created after the negative invoice line conversion.|Optional|62.0|
|`effectiveDate`|String|Date stamped on the credit memo that’s created after the negative invoice line conversion.|Required|62.0|
|`invoiceId`|String|ID of the invoice whose negative invoice lines must be converted into a posted credit memo.|Required|62.0|
|`invoiceLines`|List\<`String`>|Complete list of the negative invoice lines along with the associated invoice line taxes. The specified negative invoice lines are converted into a posted credit memo.|Required|62.0|

