---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aaab182e076c904afcebd636405f16ec492d3afeaff920d07803cd677199231d
title: Digital Verification Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-digital-verification-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-digital-verification-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f102b1c7335a62f7a901735179b14b9094e8db22c88e3b9266a2a13143ea736a
products:
  - Life Sciences
---

# Digital Verification Output

Output Representation for the digital verification API request.

## Sample Response


```nolang
{
  "isSuccess": true,
  "message": "Performed all Steps of Digital Verification Successfully",
  "code": 200
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|String|Response code of the Digital Verification API.|Small, 60.0|60.0|
|`isSuccess`|Boolean|Indicates whether the digital verification process was successful (`true`) or not (`false`).|Small, 60.0|60.0|
|`message`|String|Feedback message from the digital verification API request.|Small, 60.0|60.0|

