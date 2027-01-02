---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 622273657ae7b52cb7874bd0af6894328216f56aeb587655b25a9acc153d1973
title: Medication Statement Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-med-statement-output.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-med-statement-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6273994174644d5fff612c3215466565a33d4b0ac8bb9b91333dfac555bd53a4
products:
  - Health
---

# Medication Statement Output

Output representation of the medication statement create request.

## JSON example


```nolang
{
  "code": "200",
  "errorCode": "",
  "errorMessage": "",
  "medicationStatementId": "0juRM00000000dDYAQ",
  "status": "Success"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|String|The code of the medication statement create request.|Big, 54.0|54.0|
|`errorCode`|String|The error code in case of failure.|Big, 54.0|54.0|
|`errorMessage`|String|The error message in case of failure.|Big, 54.0|54.0|
|`medicationStatementId`|String|The ID of the medication statement that is generated after the request is successful.|Big, 54.0|54.0|
|`status`|String|Indicates the status of the medication statement creation.|Big, 54.0|54.0|

