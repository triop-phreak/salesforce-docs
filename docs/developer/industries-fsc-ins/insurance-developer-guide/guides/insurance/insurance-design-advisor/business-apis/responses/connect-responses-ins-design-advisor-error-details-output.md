---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57442afad34827dd3997cd192a5fa01ad5c3e4843946a6bd1f55e8a3f0438d40
title: Insurance Design Advisor Error Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/responses/connect-responses-ins-design-advisor-error-details-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-design-advisor-error-details-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0433829d2fd75b4ebe8ec103492843b1ca304bd9dee7de093f5aa4dc65e04d6d
products:
  - Insurance
---

# Insurance Design Advisor Error Details

Output representation of one validation diagnostic, including the error code and message.

## JSON Example


```nolang
{
  "code": "SF-INS-DSAV-00031",
  "message": "The specified attribute exists but is not active."
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|String|Code that identifies the validation failure. Per-attribute failures use `SF-INS-DSAV-00030` when the attribute definition isn’t found, `SF-INS-DSAV-00031` when it exists but isn’t active, and `SF-INS-DSAV-00032` when the lookup doesn’t include an attribute ID, code, or developer name.|Big, 68.0|68.0|
|`message`|String|Message that describes why the attribute is invalid and how to resolve it.|Big, 68.0|68.0|

