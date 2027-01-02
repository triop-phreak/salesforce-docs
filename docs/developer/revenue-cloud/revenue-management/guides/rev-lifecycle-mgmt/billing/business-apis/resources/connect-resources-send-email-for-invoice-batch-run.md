---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08d3242c0f4912acc8ec13ab32b7dcf10cb9f7d257ab5412924da1bf1fccfc19
title: Send Emails for Posted Invoices (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-send-email-for-invoice-batch-run.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-send-email-for-invoice-batch-run.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf79b60ba336a5646f51e81b4abbd9ef71ed2dd9f8c67fd42e53ba87e567e40c
products:
  - Revenue Cloud
---

# Send Emails for Posted Invoices (POST)

Send emails for the posted invoices of a specified invoice batch run ID.

Each email includes a custom message template in the email body and an attachment of the Invoice Document PDF. The email template is based on the user preferences defined on the Billing Profile, Legal Entity, or Billing Settings page.

## Special Access Rules

Enable the **Configure Email Delivery Settings** toggle from the Billing Settings page from Setup.

## Resource


```nolang
/commerce/invoicing/invoice-batch-runs/actions/send-email
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/commerce/invoicing/invoice-batch-runs/actions/send-email
```

## Available Version

65.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
  "invoiceBatchRunId": "5IRLT000001SIJB4A4"
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`invoiceBatchRunId`|String|ID of the invoice batch run record to send emails for the posted invoices of an invoice batch run.|Required|65.0|

## Response Body for POST

[Send Email Response](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-send-email-for-invoice-batch-run-output.md)

