---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d20b9d10d8fc9b2c5cddbc36f0c6a7125428813edb07c0acba1e44af2281f8b
title: Insurance Design Advisor Error Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/responses/connect-responses-ins-design-advisor-error-response.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-design-advisor-error-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2fd5732be128590b9725f1bbb9a343e5bac7db009dc7d31e15f40f4f33d0cca
products:
  - Insurance
---

# Insurance Design Advisor Error Response

Output representation of a top-level error returned before per-attribute validation runs.

## JSON Example


```nolang
{
  "code": "INSUFFICIENT_ACCESS",
  "message": "Access denied"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|String|Code that identifies the failure. Examples include `SF-INS-DSAV-00032` when the request body is missing or the lookup list is empty, `INSUFFICIENT_ACCESS` when the caller lacks access or Digital Insurance isn’t enabled, and `INTERNAL_SERVER_ERROR` for an unexpected failure.|Big, 68.0|68.0|
|`message`|String|Message that describes the failure.|Big, 68.0|68.0|

