---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a4394ddbab428ac636291119dc5bd691ed6eaff80fabe2dba2a287e923a3428
title: E-signature Envelope Void
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/docgen/connect-resources-esign-envelope-void.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-esign-envelope-void.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a299f0031707f3f2ab7d6c4fe876169f1401d9f88e6425a8ea95ee3142b589d2
products:
  - Salesforce Contracts
---

# E-signature Envelope Void

Expire or void envelopes associated with an object.

## Resource


```nolang
/connect/e-sign/signature-requests/$SOURCE_OBJECT_ID/envelopes/void
```

## Available Version

56.0

## HTTP Methods

PATCH

## Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v56.0/connect/e-sign/signature-requests/{sourceObjectId}/envelopes/void
```

## JSON Example


```nolang

{
    "voidedReason": "",//required
    "senderEmail": ""
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`senderEmail`|String|Refers to the email of the user who initiated the voiding.|Optional|56.0|
|`voidedReason`|String|Reason for which the envelope is being voided.|Required|56.0|

## Response Body for PATCH

[Envelope Void Response](https://developer.salesforce.com/docs/revenue/responses/connect-responses-envelope-void-respons.md)

