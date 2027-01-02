---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee06ad0c12e3a6a90fe74ffa8ab94b5f1dc75b42725e074b24e2915b64634256
title: Error Response Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/industries/responses/connect-responses-errors-response.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-errors-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62f8806544eca72decf08e1be24a5a9b2042bff62216916745abe0fd35107d31
products:
  - Life Sciences
---

# Error Response Output

Error response representation.

## JSON Example


```nolang
{
  "error": {
    "code": "INVALID_INPUT",
    "message": "The ReceivedDocument field doesn’t exist in the specified DocumentChecklistItem object."
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCode`|String|Error code.|Small, 55.0|55.0|
|`message`|String|Message stating the reason for error, if any.|Small, 55.0|55.0|

