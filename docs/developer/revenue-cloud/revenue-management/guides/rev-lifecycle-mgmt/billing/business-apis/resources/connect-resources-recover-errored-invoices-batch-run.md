---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd315cb3b6e29ac53fc55a13701531e23cd68574daac635d129f703671379708
title: Invoice Run Recovery (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-recover-errored-invoices-batch-run.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-recover-errored-invoices-batch-run.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20f039dc735c3772246568ceab4d060c2fc351d7ebeb1d16c55fb0f89f7174c7
products:
  - Revenue Cloud
---

# Invoice Run Recovery (POST)

Recover records associated with a failed invoice run. Recovery is required only when billing schedules remain in the `Processing`, `Void In Progress`, or `Error` status.

## Special Access Rules

To use this API, you need the Invoice Scheduler API permission set.

## Resource


```nolang
/commerce/invoicing/invoice-batch-runs/{invoiceBatchRunId}/actions/recover
```

The _invoiceBatchRunId_ parameter is the ID of the failed invoice batch run record whose details you want to retrieve.

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/commerce/invoicing/invoice-batch-runs/{5IRxx0000004TwGGAU}/actions/recover
```

## Available Version

62.0

## HTTP Methods

POST

## Response Body for POST

[Invoice Batch Run Recovery](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-invoice-batch-run-recovery-output.md)

