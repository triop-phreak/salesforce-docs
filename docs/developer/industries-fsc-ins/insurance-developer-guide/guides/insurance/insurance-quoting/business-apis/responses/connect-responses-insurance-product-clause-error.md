---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c9cffdbf1f73131d87c534453d021fc406c677f4ddc5ddfdc191593f12c20c5
title: Product Clause Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/responses/connect-responses-insurance-product-clause-error.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-product-clause-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4ff7f1f28c589abefcb8a15dc621d8c9b273609dcf18f4dfdeaf08503dbd498
products:
  - Insurance
---

# Product Clause Error

Output representation of an error that occurred during the product clause operation.

## JSON Example


```nolang
{
  "code": "DUPLICATE_API_NAME",
  "message": "A product clause with this API name already exists."
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|String|Error code that identifies the type of error.|Big, 65.0|65.0|
|`message`|String|Message that describes the error.|Big, 65.0|65.0|

