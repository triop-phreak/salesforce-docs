---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86700fca9032bada46765f3a4116467c50d86ab06c265d61b39105edd819c50f
title: Product Requirement Specification Error Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/responses/connect-responses-product-requirement-specification-error-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-responses-product-requirement-specification-error-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a458d28fa9c053f28d9d7a9991654b71ad588d195aeeb4265c2b3de3a52f0c3b
products:
  - Manufacturing
---

# Product Requirement Specification Error Detail

Error representation for Product Requirement Specification operations. Null if the operation was successful.

## JSON Example


```nolang
{
    "field": "name",
    "message": "Name is required and cannot be empty",
    "code": "REQUIRED_FIELD_MISSING"
  }
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|String|An error code identifying the issue|Small, 66.0|66.0|
|`field`|String|The API name of the field that caused the error, if applicable|Small, 66.0|66.0|
|`message`|String|A description of the error|Small, 66.0|66.0|

