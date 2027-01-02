---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66067e3943eaee644f69447c1c6ad86b5711efb7235efa23c809709c1c4b9de8
title: TaxTransactionType Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercetax/taxtransactiontype/apex-enum-commercetax-taxtransactiontype.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-commercetax-taxtransactiontype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6f4ff248e9ca57105898946364c7f7549e8239548726e37cb4ba70d14a3ee16
products:
  - Salesforce Platform
---

# TaxTransactionType Enum

Shows whether the tax transaction is for a credit or debit transaction.

## Usage

Used by the [CalculateTaxResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/calculatetaxresponse/apex-class-commercetax-calculatetaxresponse.md) and [CalculateTaxRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/calculatetaxrequest/apex-class-commercetax-calculatetaxrequest.md) class methods.

## Enum Values

The `commercetax.TaxTransactionType` enum includes these values.

|Value|Description|
|-----|-----------|
|`Credit`|Represents a credit transaction.|
|`Debit`|Represents a debit transaction.|
|`Void`|Specifies that the tax engine has voided the document that's mentioned in the `referenceDocumentCode` property value.|

