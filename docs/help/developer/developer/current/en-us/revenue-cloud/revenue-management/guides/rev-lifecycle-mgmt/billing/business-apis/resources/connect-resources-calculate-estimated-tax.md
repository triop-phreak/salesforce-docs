---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce33043f969c9a08b4e54aa3af2d9653b05a83341f8f874a362b88fccbdbcfbb
title: Invoice Estimated Tax Calculation (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-calculate-estimated-tax.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-calculate-estimated-tax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc20bfb5bafe64d24d50a0f4c8a167228ee73fb00b0241f32e98fa444523423a
products:
  - Revenue Cloud
---

# Invoice Estimated Tax Calculation (POST)

Calculate estimated tax for invoices with invoice lines that have the `TaxProcessingStatus` as either `Pending` or `Estimated`.

## Resource


```nolang
/commerce/invoicing/invoices/collection/actions/calculate-estimated-tax
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/commerce/invoicing/invoices/collection/actions/calculate-estimated-tax
```

## Available Version

63.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
  "invoiceIds": ["3ttxx0000004CIjAAM"]
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`correlationId`|String|Splunk correlation ID to track the messages that are related to the request and are logged in Splunk by the different services involved in the request. If the ID isn’t specified, the service creates a random Universally Unique Identifier (UUID).|Optional|63.0|
|`invoiceIds`|String[]|IDs of the invoices for which the estimated tax must be calculated. You can specify one invoice per API request.|Required|63.0|

## Response Body for POST

[Revenue Async Response](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-revenue-async-output.md)

