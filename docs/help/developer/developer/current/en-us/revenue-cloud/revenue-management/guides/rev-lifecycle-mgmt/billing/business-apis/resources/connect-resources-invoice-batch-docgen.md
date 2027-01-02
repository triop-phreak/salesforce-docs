---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 878d32ba17ae70bb6a8055179ea01548902db87cb67305f2c00ad7b77ea044c4
title: Batch Invoices Document Generation (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-invoice-batch-docgen.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-invoice-batch-docgen.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a5893ecb96a868b74910c5a9c106d621cfa8c5252b43e2ebc2e31554bd78476
products:
  - Revenue Cloud
---

# Batch Invoices Document Generation (POST)

Asynchronously generate PDF documents for the invoices that are in the `Draft` or `Posted` status and are associated with an invoice batch run record.

## Special Access Rules

This API is available with Revenue Cloud Billing. To use this API, enable Document Generation for Billing. Additionally, you need either the Billing Operations User permission set or the Billing Admin permission set, along with the Docgen Designer permission set and Docgen Designer Standard User permission set.

## Resource


```nolang
/commerce/billing/invoices/invoice-batch-docgen/{invoiceBatchRunId}/actions/{actionName}
```

-   The _invoiceBatchRunId_ parameter is the ID of the invoice batch run record that created the `Draft` or `Posted` invoices.
-   The _actionName_ parameter is the name of the action you want to perform on the specified invoice batch run record.

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/commerce/billing/invoices/invoice-batch-docgen/{5KPxx0025063GSmSAX}/actions/{run}
```

## Available Version

63.0

## HTTP Methods

POST

## Response Body for POST

[Batch Invoice Document Generation](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-batch-invoice-doc-gen-output.md)

