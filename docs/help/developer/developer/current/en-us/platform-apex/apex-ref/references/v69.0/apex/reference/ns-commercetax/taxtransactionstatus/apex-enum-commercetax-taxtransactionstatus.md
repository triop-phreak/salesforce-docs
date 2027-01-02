---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6750b433759dcdf20da589982d84c33ebec0835c2fc335f862f5bd08268dd25c
title: TaxTransactionStatus Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercetax/taxtransactionstatus/apex-enum-commercetax-taxtransactionstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-commercetax-taxtransactionstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7db86d449d8e94b5ee47bda4ebb3c66cb0095dda61f5aa52d5ac1185e3e5b2d6
products:
  - Salesforce Platform
---

# TaxTransactionStatus Enum

Shows whether the tax transaction has been committed or uncommitted.

## Usage

Used by the [CalculateTaxResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/calculatetaxresponse/apex-class-commercetax-calculatetaxresponse.md) class method.

## Enum Values

The `commercetax.TaxTransactionStatus` enum includes these values.

|Value|Description|
|-----|-----------|
|`Committed`|Tax has been calculated and committed.|
|`Uncommitted`|Tax has been calculated but hasn't been committed.|

