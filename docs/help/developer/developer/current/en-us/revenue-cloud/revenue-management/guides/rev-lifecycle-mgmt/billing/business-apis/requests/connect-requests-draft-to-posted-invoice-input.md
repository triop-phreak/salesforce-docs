---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eea371e567f38bf86bb5a48d317befb4c66f470ebba588dd1049fd6a233e9c0b
title: Invoice Draft To Posted Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-draft-to-posted-invoice-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-draft-to-posted-invoice-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49cff2a54fd3d493c5909a9f550b054093cc3d3a2e52c9de8c698e309ae3d918
products:
  - Revenue Cloud
---

# Invoice Draft To Posted Input

Input representation of the details of the draft invoice that’s posted.

## JSON Example


```nolang
{
  "invoiceIds": ["3ttxx0000004CIjAAM"]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`correlationId`|String|Splunk correlation ID to track the messages that are related to the request and are logged in Splunk by the different services involved in the request. If the ID isn’t specified, the service creates a random Universally Unique Identifier (UUID).|Optional|62.0|
|`invoiceIds`|String[]|IDs of the invoice records in `Draft` status to be posted. You can post one draft invoice per API request.|Required|62.0|

