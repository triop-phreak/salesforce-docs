---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1265348d9356f8ae6242a04878ed2ff27f31bbb200610cf7bd39a07f4a2c9a4
title: Create Visit Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/retail-api/responses/connect-responses-create-visit-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-create-visit-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a936dd3f8e8a7858d0d01574ab0eff74efd2bf4b7e615ebede10de2520406809
products:
  - Life Sciences
---

# Create Visit Output

Output representation of the create visit request.

## JSON Example


```nolang
{
  "code": "201",
  "errorCode": "",
  "errorMessage": "",
  "status": "Success",
  "visitId": "<visitId>"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|String|Code returned by the create visit request.|Small, 55.0|55.0|
|`errorCode`|String|Error code with information about the error.|Small, 55.0|55.0|
|`errorMessage`|String|Message stating the reason for error, if any.|Small, 55.0|55.0|
|`status`|String|Status of the create visit request.|Small, 55.0|55.0|
|`visitId`|String|ID of the visit record that is created.|Small, 55.0|55.0|

