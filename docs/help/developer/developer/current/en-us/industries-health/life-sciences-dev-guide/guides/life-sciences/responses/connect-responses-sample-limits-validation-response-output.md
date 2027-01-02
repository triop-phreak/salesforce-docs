---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0bd0ec53893ab6f906f723859facf0a0b03740fe5364250a8577e343bbf4dd3
title: Sample Limits Validation Response Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/responses/connect-responses-sample-limits-validation-response-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-sample-limits-validation-response-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 620f278d1dacfd966b6962f512a5efa57530f442eb02faa6f79541c811d7fb78
products:
  - Life Sciences
---

# Sample Limits Validation Response Output

Output representation for a sample limits validation request.

## JSON example


```nolang
{
  "code": null,
  "message": null,
  "response": {
    "result": "Error",
    "validationResults": [
      {
        "message": "Quantity exceeds sample limits",
        "errors": [
          {
            "type": "sampleLimit",
            "message": "Quantity exceeds sample limits",
            "lotAllocationWarningMessage": null,
            "filters": [
              {
                "value": "1KeXXXXXXXXXXXX0AM",
                "field": "sample"
              }
            ],
            "accountId": "001XXXXXXXXXXXXAAG"
          }
        ],
        "errorLevel": "validation",
        "errorBehaviour": "Error"
      }
    ],
    "errorBehaviour": "Error",
    "message": "Quantity exceeds sample limits",
    "errors": [
      {
        "type": "sampleLimit",
        "message": "Quantity exceeds sample limits",
        "lotAllocationWarningMessage": null,
        "filters": [
          {
            "value": "1KeXXXXXXXXXXXXz0AM",
            "field": "sample"
          }
        ],
        "accountId": "001XXXXXXXXXXXX1AAG"
      }
    ],
    "errorLevel": "validation"
  },
  "success": true
}

```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|String|The API error code, if available.|Small, 65.0|65.0|
|`message`|String|The error or success message, if available.|Small, 65.0|65.0|
|`response`|Map\<String, Object>|Data related to the sample limits validation results.|Small, 65.0|65.0|
|`success`|Boolean|Indicates whether the request was successful (`true`) or not (`false`).|Small, 65.0|65.0|

