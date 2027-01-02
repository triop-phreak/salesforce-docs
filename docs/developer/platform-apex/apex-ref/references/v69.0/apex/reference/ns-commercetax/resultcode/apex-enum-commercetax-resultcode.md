---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56973c44b3d96b22f5bb183c7b5da7038f888b6fdbe948fffeb926d6125856f1
title: ResultCode Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercetax/resultcode/apex-enum-commercetax-resultcode.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-commercetax-resultcode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f89759fe99c572907ee86ae904f13d02e407b52518167e03103112b1d50a850
products:
  - Salesforce Platform
---

# ResultCode Enum

Code that represents the results of a tax request made to the tax engine.

## Usage

Used by the [ErrorResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/errorresponse/apex-class-commercetax-errorresponse.md) class method.

## Enum Values

The `commercetax.ResultCode` enum includes these values.

|Value|Description|
|-----|-----------|
|`TaxEngineError`|Represents an error that occurred during the tax request process.|
|`ReferenceDocumentCodeMissing`|Specifies if the document mentioned as a `referenceDocumentCode` value isn't available in the tax engine.|

