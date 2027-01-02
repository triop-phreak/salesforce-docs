---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7e134eb250585b576ce113bb75052cf3e5e10d997bff7f176bcca6bc94c7dbb
title: Out-of-Sequence Endorse Policy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/responses/connect-responses-out-of-sequence-endorse-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-out-of-sequence-endorse-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 409c4b7af29545db6b839823040074dcaa34e16d868120ad137ae0a315f36d8d
products:
  - Insurance
---

# Out-of-Sequence Endorse Policy

Output representation of the details for the out of sequence policy endorsement process.

## JSON Example


```nolang
{
  "error": [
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
  ],
  "jobIdentifier": "15Uxx0000004CUWEA2"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`error`|[Error Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-error-output.md)[]|Error details when the out-of-sequence endorsement operation fails.|Small, 65.0|65.0|
|`jobIdentifier`|String|ID of the job that's created for the out-of-sequence endorsement process.|Small, 65.0|65.0|

