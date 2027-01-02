---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9b77d142542d2b723e81c57e7edc89adcd94a29f2454f66c4606d09b4b1fe38
title: Void a Posted Invoice (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-void-a-posted-invoice.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-void-a-posted-invoice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2959dcdacfebd359299ccb775ad67e6b0ff046655ecbf6bd38a39765520502e
products:
  - Revenue Cloud
---

# Void a Posted Invoice (POST)

Void a posted invoice to rebill the customer, if necessary.

This API request changes the invoice status from `Posted` to `Void In Progress`. The invoice remains in the `Void In Progress` status until the credit is applied and financial fields are recalculated on the invoice’s related billing period items and billing schedule. The invoice status changes to `Voided` after all recalculations are completed.

Keep these considerations in mind when you use this API.

-   The balance and total amount on the invoice must be equal. If these amounts aren’t equal due to payments or credits, the API request fails.
-   You can’t call other APIs on an invoice with the `Void In Progress` status. You also can’t update the invoice fields.
-   You can void only the most recently posted invoice on a billing schedule.
-   To void an invoice that has payments or credits, use the [Credit Memo Unapply (POST) ](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_credit_memo_invoice_application_unapply.htm) API.

## Credit Memos

The void process creates a credit memo, which contains one credit memo line for each invoice line, including tax lines. For example, if the invoice line has a balance of US$20, the related credit memo line has a balance of $20. The credit memo’s balance is then allocated to the invoice header’s balance, reducing it to zero. A credit memo invoice application is created to record the details of the void process.

## Negative Invoice Lines

If an invoice has negative invoice lines that aren’t converted to a credit memo, you can use this endpoint to void the posted invoice.

## Special Access Rules

You need the Void a Posted Invoice API permission set to use this API.

## Resource


```nolang
/commerce/invoicing/invoices/{invoiceId}/actions/void
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/commerce/invoicing/invoices/{3ttxx00000000XtAAI}/actions/void
```

## Available Version

62.0

## HTTP Methods

POST

## Path Parameter for POST

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`invoiceId`|String|ID of the posted invoice to be voided.|Required|62.0|

## Response Body for POST

[Revenue Async Response](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-revenue-async-output.md)

