---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11ef6dfce2a81ccfd98c4024e745a8fa31b143f4e5ed6487a032fb261d311681
title: E-signature Envelope Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/docgen/connect-resources-esign-envelope-status.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-esign-envelope-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c755d9b51b012e6856290e6ab4a98048add85b7434b83096a3cdcc17955dca9
products:
  - Salesforce Contracts
---

# E-signature Envelope Status

Update e-signature envelope status.

## Resource


```nolang
/connect/e-sign/signature-requests/$SOURCE_OBJECT_ID/envelopes/status
```

## Available Version

56.0

## HTTP Methods

PATCH

## Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v56.0/connect/e-sign/signature-requests/{sourceObjectId}/envelopes/status
```

## Response Body for PATCH

[Envelope Status List Response](https://developer.salesforce.com/docs/revenue/responses/connect-responses-envelope-status-list-respons.md)

