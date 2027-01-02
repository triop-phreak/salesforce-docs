---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ac366bb4f338491063f8c381a7110f61c31bf2cc5b20cd4d36d409ef3a85a63
title: Batch Invoices Draft to Posted Status (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-batch-draft-invoices-to-posted.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-batch-draft-invoices-to-posted.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ed6b4b89ffebbfa669d05d06d74b4a9f402d28366031f2ea5df1251db926853
products:
  - Revenue Cloud
---

# Batch Invoices Draft to Posted Status (POST)

Update a batch of invoices from `Draft` to `Posted` status for a credit memo application.

## Special Access Rules

To use this API, you need the Billing Operations User permission set.

## Resource


```nolang
/commerce/invoicing/invoice-batch-runs/{invoiceBatchRunId}/actions/draft-to-posted
```

This API posts the draft invoices and changes the status of the invoices from `Draft` to `Posted`.

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/commerce/invoicing/invoice-batch-runs/{5IRNZ0000000cA94AI}/actions/draft-to-posted
```

## Available Version

62.0

## HTTP Methods

POST

## Path Parameter for POST

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`invoice​Batch​RunId`|String|ID of the invoice batch run record that creates the draft invoices.|Required|62.0|

## Response Body for POST

[Invoice Batch Draft To Posted](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-invoice-batch-draft-to-posted-output.md)

