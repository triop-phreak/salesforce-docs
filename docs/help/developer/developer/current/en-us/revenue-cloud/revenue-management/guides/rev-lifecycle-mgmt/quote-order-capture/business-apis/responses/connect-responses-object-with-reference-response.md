---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bea53137ac70dec3ad1713affdcb4485aeec2b46f65e52e12d0c5df90209148f
title: Object Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/responses/connect-responses-object-with-reference-response.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-object-with-reference-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d44d90073e1006551f16bf81115c9c423aa82cf9fb7bd76cd047b51afa05a417
products:
  - Revenue Cloud
---

# Object Reference

Output representation of an sObject with a reference ID along with any potential error.

## Sample Response


```nolang
{
  "referenceid": "refQuote",
  "record": {
    "attributes": {
      "type": "Quote",
      "method": "POST"
    },
    "quantity": "2"
  },
  "error": {
    "errorCode": "INVALID_API_INPUT",
    "message": "Reference Id format is irrelevant."
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`referenceId`|String|ID that identifies the specific Salesforce object that’s returned in the API response.|Small, 59.0|59.0|
|`record`|Map\<String, Object>|The sObject record data represented as a map of attribute names to their values.|Small, 59.0|59.0|
|`error`|[https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_error_response.htm](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_error_response.htm)[]|Detailed information about any error associated with the sObject in the response.|Small, 59.0|59.0|

