---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ccf7d5cdd70e89840b7c5cae124bbd14d1ba5f9fbc6623c5349999c90127ddde
title: Assessment Reasons Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/discovery-framework/connect-requests-assessment-responses-assessment-reason-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-assessment-responses-assessment-reason-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 958e0ad5dddf3ec6a24790112851f39a9ab7ff49db9ffaa0cf884e80507e0f86
products:
  - Industry Solutions
---

# Assessment Reasons Input

Input representation of the assessment reason in Assessment Response request.

## JSON Example



```nolang
{
        "assessmentReasons": [
            {
                "referenceRecord": "0jySG0000000qRdxxI"
            },
            {
                "referenceRecord": "0SqSG00000005HRxxY"
            },
            {
                "referenceRecord": "0kmSG0000000n7BxxQ",
                "referenceValue": "Medication Request sample"
            },
            {
                "referenceValue": "Reference Record not present"
            }
        ]
        }
    }
}
```

## Properties

| Name              | Type   | Description                                                                                        | Required or Optional | Available Version |
| ----------------- | ------ | -------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `referenceRecord` | String | Reason for the assessment.                                                                         | Optional             | 63.0              |
| `referenceValue`  | String | The supporting information when there is no Salesforce record to be added as the reference record. | Optional             | 63.0              |
