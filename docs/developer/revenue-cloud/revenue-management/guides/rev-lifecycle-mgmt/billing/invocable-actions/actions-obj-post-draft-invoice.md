---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c253418d0895de9ef96964d5357996ea2d51421a4aab0c888d73f957f1ca5576
title: Post Draft Invoice Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/invocable-actions/actions-obj-post-draft-invoice.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-post-draft-invoice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f670d973cafe78a122f47977f92d222bd02821de79ec2efbe90b4ddd658ba86
products:
  - Revenue Cloud
---

# Post Draft Invoice Action

Update the status of an invoice from `Draft` to `Posted` for a credit memo application.

This action uses the ID of the draft invoice and triggers an asynchronous process to post the invoice. This action is available in API version 62.0 and later.

## Special Access Rules

The Post Draft Invoice action is available in Enterprise, Unlimited, and Developer Editions where Billing is enabled. To use this action, you need the Billing Operations User permission set.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/postDraftInvoice`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`correlationId`|string|Splunk correlation ID to track the messages that are related to the request and are logged in Splunk by the different services involved in the request. If the ID isn’t specified, the service creates a random Universally Unique Identifier (UUID).|
|`invoiceId`|string|Required. ID of the `Draft` invoice to be posted.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`requestIdentifier`|string|UUID that’s used to track the status of the asynchronous action.|
|`statusUrl`|string|URL that’s used to check the status of the API request.|

## Example

**POST**

This example shows a sample request for the Post Draft Invoice action.


```nolang
{
  "inputs": [
    {
      "invoiceId": "3ttDU00000000iZYAQ"
    }
  ]
}
```

This example shows a sample response for the Post Draft Invoice action.


```nolang
{
  "actionName": "postDraftInvoice",
  "errors": null,
  "isSuccess": true,
  "outputValues": {
    "requestIdentifier": "4sFDU00000000652AA",
    "statusUrl": "/services/data/v62.0/sobjects/AsyncOperationTracker/16Pxx0000004NhAEAU"
  }
}
```

