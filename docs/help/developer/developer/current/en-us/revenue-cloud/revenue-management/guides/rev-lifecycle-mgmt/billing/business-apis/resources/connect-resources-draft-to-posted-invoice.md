---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c75a44031cbb78d0539170e48265755672213bc6be5a033159d63375eb0ef912
title: Invoice Draft to Posted Status (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-draft-to-posted-invoice.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-draft-to-posted-invoice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8cfd3fc494f4a18abec5eeeac0dcf6d9122dcf017857b226ddfe6892fbb51911
products:
  - Revenue Cloud
---

# Invoice Draft to Posted Status (POST)

Update the status of the invoice from Draft to Posted.

This API calls an external tax engine or provides information to your tax adapter implementation to calculate taxes for the draft invoice, post the invoice, and update the related billing schedules and billing periods.

## Special Access Rules

You need the Billing Operations User permission set to use this API.

## Resource


```nolang
/commerce/invoicing/invoices/collection/actions/post
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/commerce/invoicing/invoices/collection/actions/post
```

## Available Version

62.0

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
|`correlationId`|String|Splunk correlation ID to track the messages that are related to the request and are logged in Splunk by the different services involved in the request. If the ID isn’t specified, the service creates a random Universally Unique Identifier (UUID).|Optional|62.0|
|`invoiceIds`|String[]|IDs of the invoice records in `Draft` status to be posted. You can post one draft invoice per API request.|Required|62.0|

## Response Body for POST

[Revenue Async Response](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-revenue-async-output.md)

