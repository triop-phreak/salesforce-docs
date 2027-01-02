---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0cfba9527b13bb51e044b6993f8f99b73fee2b500740a4946412137cf10afcd3
title: Insurance Request Validation Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/responses/connect-responses-ins-request-validation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-request-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e938d3ea689c020b88da8f5d981edf1cb0b063132c4161de8aae3f3a3febc4ee
products:
  - Insurance
---

# Insurance Request Validation Response

Response representation that contains the overall request validation result, individual findings, and any request-level errors that prevented validation.

## JSON Example


```nolang
{
  "isValid": false,
  "results": [
    {
      "isValid": false,
      "code": null,
      "instructions": "Attribute code 'INVALID_ATTR' is not defined in the attribute definitions."
    }
  ],
  "errors": []
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Insurance Design Advisor Error Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-design-advisor-error-response.md)[]|List of request-level errors that prevented validation from being performed, such as a missing required input value. Empty or absent when validation runs normally.|Big, 68.0|68.0|
|`isValid`|Boolean|Overall validation status. Returns `true` when no validation issues are found; otherwise returns `false`.|Big, 68.0|68.0|
|`results`|[Insurance Request Validation Result](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-request-validation-result.md)[]|List of validation findings generated during request validation. Each finding describes a detected issue or informational message.|Big, 68.0|68.0|

