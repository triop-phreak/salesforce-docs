---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dbb5677bc414dd003db5140268ad0003141f35b393bf2a64760e3ad57095e0ab
title: Send Email Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-send-email-for-invoice-batch-run-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-send-email-for-invoice-batch-run-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d3a507ad865d0384285fb4caa329d1ab205abdae57271f08f0561c1da77e44d
products:
  - Revenue Cloud
---

# Send Email Input

Input representation of the request to send an email for an invoice batch run.

## JSON Example


```nolang
{
  "invoiceBatchRunId": "5IRLT000001SIJB4A4"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`invoiceBatchRunId`|String|ID of the invoice batch run record to send emails for the posted invoices of an invoice batch run.|Required|65.0|

