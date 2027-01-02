---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a89edbe5834b35b45f479b2b9501a7395d2c0244cb76f2ba78b74088b4ca6ce
title: Insurance Lookup Error Code Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/responses/connect-responses-ins-lookup-error-code.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-lookup-error-code.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d268f105ebcb314a9aa01b372dd21c49d72852caba8c7c03b6c6e478a5186f48
products:
  - Insurance
---

# Insurance Lookup Error Code Response

Response representation that contains the looked-up error code description, optional cause, resolution instructions, and any request-level errors.

## JSON Example


```nolang
{
  "errorCode": "SF-INS-DSAV-00023",
  "errorDescription": "The product code is already in use by another product. Use a unique product code.",
  "errorCause": null,
  "instructions": "Assign a unique product code to this product. Navigate to the product record and update the ProductCode field to a value that is not used by any other product in the catalog.",
  "errors": []
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCause`|String|Detailed explanation of the underlying business logic or validation rule that triggered this error. This field is omitted if a cause is unavailable or `null`.|Big, 68.0|68.0|
|`errorCode`|String|Error code that’s looked up.|Big, 68.0|68.0|
|`errorDescription`|String|Human-readable description of the error. For known error codes, this is the registered description. It shows an informative “not found” message if the error code is unrecognized.|Big, 68.0|68.0|
|`errors`|[Insurance Design Advisor Error Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-design-advisor-error-response.md)[]|List of request-level validation or processing errors encountered before executing business logic. This list is only shown when the request fails basic validation (such as a missing or blank `errorCode`). On a successful request, this list is empty.|Big, 68.0|68.0|
|`instructions`|String|Step-by-step troubleshooting guidance to resolve the error. For known codes with an instructions section, this is the localized instruction text. For unknown codes, this property provides format guidance.|Big, 68.0|68.0|

