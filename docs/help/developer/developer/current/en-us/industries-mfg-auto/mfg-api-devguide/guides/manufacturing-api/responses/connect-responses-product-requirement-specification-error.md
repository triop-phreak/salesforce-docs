---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45df2ce8bf14aa2b85950faccdfb3bbf0b370c5489240871259dc8d723ad1a5a
title: Product Requirement Specification Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/responses/connect-responses-product-requirement-specification-error.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-responses-product-requirement-specification-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4cdf693f3ee7de60e590af5f8e53ed7191d7f459329dc85166b84da5b65e559
products:
  - Manufacturing
---

# Product Requirement Specification Error

Error representation for Product Requirement Specification operations.

## JSON Example


```nolang
{
    "requestUniqueId": "req-12345-abcde",
    "status": "ERROR",
    "message": "Validation failed for Product Requirement Specification",
    "details": [
      {
        "field": "name",
        "message": "Name is required and cannot be empty",
        "code": "REQUIRED_FIELD_MISSING"
      },
      {
        "field": "accountId",
        "message": "Invalid Account ID format",
        "code": "INVALID_ID_FORMAT"
      }
    ]
  }
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`details`|[Product Requirement Specification Error Detail](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-responses-product-requirement-specification-error-detail.md)[]|A list of specific errors that occurred|Small, 66.0|66.0|
|`message`|String|A high-level message describing the error|Small, 66.0|66.0|
|`requestUniqueId`|String|The unique ID from the request, used for tracing|Small, 66.0|66.0|
|`status`|String|The status of the operation|Small, 66.0|66.0|

