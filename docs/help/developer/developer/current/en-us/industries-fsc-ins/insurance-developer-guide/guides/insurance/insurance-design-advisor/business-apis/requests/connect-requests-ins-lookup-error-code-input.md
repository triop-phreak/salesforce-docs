---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c23bddeaad4efc794a20bfe6cf924df6a869443ca1ba13b5e798a4a728a22ff
title: Insurance Lookup Error Code Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/requests/connect-requests-ins-lookup-error-code-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-ins-lookup-error-code-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1ac761b9eff14b70f3cd4c850139a21633e2cf1107c08984f26d0c28c2ccc7e
products:
  - Insurance
---

# Insurance Lookup Error Code Input

Input representation that specifies the insurance error code to look up.

## JSON Example


```nolang
{
  "errorCode": "SF-INS-DSAV-00023"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`errorCode`|String|The unique alphanumeric insurance error code identifier to look up. Must follow the `SF-INS-XXX-NNNNN` format, for example, `SF-INS-DSAV-00023` and `SF-INS-COM-00009`.|Required|68.0|

