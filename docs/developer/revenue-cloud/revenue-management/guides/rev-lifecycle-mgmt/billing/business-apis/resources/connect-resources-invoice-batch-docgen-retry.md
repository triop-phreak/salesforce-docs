---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25e562249f9898e78c6ca1ba370b8465e017fff43ad7c29ece3da839a481615e
title: Batch Invoices Document Generation Retry (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-invoice-batch-docgen-retry.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-invoice-batch-docgen-retry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7191f7ae7590b5c000fd5b90e034f499f3571fbf82e7daa300897979f5a3c90a
products:
  - Revenue Cloud
---

# Batch Invoices Document Generation Retry (POST)

Asynchronously regenerate PDF documents for the invoices that are in the `Draft` or `Posted` status and failed in an earlier invoice batch run.

## Special Access Rules

This API is available with Revenue Cloud Billing. To use this API, enable Document Generation for Billing. Additionally, you need either the Billing Operations User permission set or the Billing Admin permission set, along with the Docgen Designer permission set and Docgen Designer Standard User permission set.

## Resource


```nolang
/commerce/billing/invoices/invoice-batch-docgen/{invoiceBatchRunId}/actions/{actionName}
```

-   The _invoiceBatchRunId_ parameter is the ID of the invoice batch run record that created the `Draft` or `Posted` invoices.
-   The _actionName_ parameter is the name of the action you want to perform on the specified invoice batch run record. In this case, the action is to retry generating the `Draft` or `Posted` invoices that failed earlier.

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/commerce/billing/invoices/invoice-batch-docgen/{5IRxx0000004GSmGAM}/actions/{retry}
```

## Available Version

63.0

## HTTP Methods

POST

## Response Body for POST

[Batch Invoice Document Generation](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-batch-invoice-doc-gen-output.md)

