---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9fa1c088db45f90a4326e43e559d5b6c1ca112d442943288492e8300dccd3ed7
title: Insurance Request Validation Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/responses/connect-responses-ins-request-validation-result.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-request-validation-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7272e7ca62db9f0d8baebabb5fc7b82f3f71b9e3e957a062e6629aa438a5b357
products:
  - Insurance
---

# Insurance Request Validation Result

Response representation of a single request validation finding. When the finding isn’t valid, `instructions` describes the issue and how to resolve it.

## JSON Example


```nolang
{
  "isValid": false,
  "code": null,
  "instructions": "Attribute code 'INVALID_ATTR' is not defined in the attribute definitions."
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|String|Stable error code that identifies the validation finding. Null for informational or valid findings.|Big, 68.0|68.0|
|`instructions`|String|Description of the validation finding. When `isValid` is `false`, this property includes guidance for resolving the issue. For valid or informational findings, this property can describe context such as an unsupported API path.|Big, 68.0|68.0|
|`isValid`|Boolean|Indicates whether this finding passed validation (`true`) or not (`false`). When `false`, see `instructions` for the failure reason and correction.|Big, 68.0|68.0|

