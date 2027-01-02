---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc99dda32c29f8201748b99820ab1349f9d99e6b24a0a05d1f412aaff413957e
title: Invoice Estimated Tax Calculation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-invoice-estimated-tax-calculation-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-invoice-estimated-tax-calculation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6dc41e05a2911444fc263df78ca4896092e4a506b2b2c9cb4a7d8a4509228fa1
products:
  - Revenue Cloud
---

# Invoice Estimated Tax Calculation Input

Details of the invoice for which the estimated tadsfsefx must be calculated.

## JSON Example


```nolang
{
  "invoiceIds": ["3ttxx0000004CIjAAM"]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`correlationId`|String|Splunk correlation ID to track the messages that are related to the request and are logged in Splunk by the different services involved in the request. If the ID isn’t specified, the service creates a random Universally Unique Identifier (UUID).|Optional|63.0|
|`invoiceIds`|String[]|IDs of the invoices for which the estimated tax must be calculated. You can specify one invoice per API request.|Required|63.0|

