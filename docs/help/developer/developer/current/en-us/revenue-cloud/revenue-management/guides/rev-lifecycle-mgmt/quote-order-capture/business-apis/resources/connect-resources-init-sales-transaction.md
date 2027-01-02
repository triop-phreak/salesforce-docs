---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 194260e69c82e4ceb53f71bdc3e057ee06b3d07447a62b6f7b440b0e7169ac60
title: Initialize Sales Transaction (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/resources/connect-resources-init-sales-transaction.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-init-sales-transaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b9466c860b98ce68264b7164727d14ffc104e04ba07948939fcf8baeb784c92
products:
  - Revenue Cloud
---

# Initialize Sales Transaction (POST)

Build or retrieve the context for an existing quote or order so that subsequent Place Sales Transaction operations can use that context.

Call this API when your app first loads a quote or order. The API builds or retrieves the context for the sales transaction record and returns the context ID and the context definition ID. The API doesn't create or change the quote or order.

The response also includes the `isBuiltInTransaction` field, which is always `false` for this API. The Place Sales Transaction API uses the field to indicate whether the context was built in the current request or reused from a previous transaction.

## Considerations

The API works for any sales transaction, quote or order, of any size. There's no limit on building the context for large transactions.

You can reuse the context across many requests. A context for a standard transaction expires after 10 minutes. A context for a large transaction expires after 2 hours.

## Special Access Rules

The Initialize Sales Transaction API requires the user to pass the org-level and user-level access checks for the Place Sales Transaction API.

- Turn on Core Salesforce Configure, Price, Quote (CPQ), or Place Sales Transaction.
- The `coreCPQOrRLMPlaceSalesTransactionAccess` dynamic check resolves access at run time. The check verifies that the user can access Core Salesforce CPQ or Place Sales Transaction.

## Resource


```nolang
/connect/rev/sales-transaction/actions/init
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/rev/sales-transaction/actions/init
```

## Available Version

68.0

## HTTP Methods

POST

## Request Body for POST

[Initialize Sales Transaction Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-init-sales-transaction-input.md)

## Response Body for POST

[Initialize Sales Transaction](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-init-sales-transaction-output.md)
