---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: afe392a805d276aaa12f3d37c42f7425ea96aa2522122a814fa4b6d520dd00ce
title: Error Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/responses/connect-responses-error-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-error-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b57fb3eb451d5e976fee1cf4f63ad20aeb5046724408fc4fd84ea2c6789b517c
products:
  - Insurance
---

# Error Response

Output representation of the error details.

## JSON Example


```nolang
{
  "detail": "Looks like you don't have access to this feature. Your Salesforce admin can help with that.",
  "errors": [
    {
      "code": "INTERNAL_ERROR",
      "message": "Something went wrong. Try again later or contact your Salesforce admin for help."
    }
  ],
  "instance": "",
  "title": "Access Denied"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`detail`|String|Description of the error.|Small, 62.0|62.0|
|`errors`|[Error Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-error-details-output.md)[]|Error details for the API process.|Small, 62.0|62.0|
|`instance`|String|Instance where the error occurred.|Small, 62.0|62.0|
|`title`|String|Short label for the error type.|Small, 62.0|62.0|

