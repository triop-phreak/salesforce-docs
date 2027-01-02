---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 478734084d055352d70f77ccdccca413bb000f96acd1b3a8a8fb3897dfc49331
title: Error Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/responses/connect-responses-error-details-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-error-details-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db19f43ea3d7dd184e9f906389957af92a522bcba3ed39d9172d77d693084421
products:
  - Insurance
---

# Error Details

Output representation for the details of the error code and error message.

## JSON Example


```nolang
{
      "code": "DATE_FIELD_MUST_BE_IN_ISO_FORMAT",
      "message": "Specify a date in the yyyy-MM-dd format."
    }
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|String|Error code.|Small, 62.0|62.0|
|`message`|String|Error message.|Small, 62.0|62.0|

