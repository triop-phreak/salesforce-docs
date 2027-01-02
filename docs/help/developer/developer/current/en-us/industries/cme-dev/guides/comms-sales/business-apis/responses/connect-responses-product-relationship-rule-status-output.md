---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd3546880bc4a7ab8fb2d925933198c3490551eaee85fa12c9c79d1f97e09979
title: Product Relationship Rule Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/responses/connect-responses-product-relationship-rule-status-output.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-product-relationship-rule-status-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5b162fa3feb39ab204dcc67be39d7bcb3244f4fb652ff8a1c641521572e7218
products:
  - Industry Solutions
---

# Product Relationship Rule Status

Review response status metadata, including response code, localized message, and any errors.

## JSON Example


```nolang
{
  "code": "200",
  "errors": [],
  "message": "Request completed successfully."
}
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`code`|String|HTTP-style status code for the request outcome.|Optional|68.0|
|`errors`|[Product Relationship Rule Status Error](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-product-relationship-rule-status-error-output.md)[]|List of detailed errors. Empty when the request succeeds.|Optional|68.0|
|`message`|String|Localized status message associated with the response code.|Optional|68.0|

