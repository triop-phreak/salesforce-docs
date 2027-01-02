---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7028407fae265aa2f6d3edcf12f4c0038d7a9f422352b2683469c7a956625863
title: Assessment Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/discovery-framework/connect-requests-assessment-responses-assessment-details-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-assessment-responses-assessment-details-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c257f0dcd2868633e7b119d7e28695126fa57c93eda9c4cfd2a81f902fcd0ade
products:
  - Industry Solutions
---

# Assessment Details Input

Input representation of the assessment details of Assessment Response request.

## JSON Example



```nolang
{
    "assessmentDetails": {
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
        ],
        "assessmentQuestionsResponseDetails": {
            "First_Name": {
                "originType": "Auto",
                "reviewerRole": "0hsSG0000002t8TxxQ",
                "reviewer": "003SG00000BTzxpxxD"
            },
            "Last_Name": {
                "originType": "Auto",
                "reviewerRole": "0hsSG0000002t8TxxQ",
                "reviewer": "003SG00000BTzxpxxD"
            },
            "Email": {
                "originType": "Auto",
                "reviewerRole": "0hsSG0000002t8TxxQ",
                "reviewer": "003SG00000BTzxpxxD"
            },
            "Phone": {
                "originType": "Auto",
                "reviewerRole": "0hsSG0000002t8TxxQ",
                "reviewer": "003SG00000BTzxpxxD"
            },
            "Multi_Select": {
                "originType": "Auto",
                "reviewerRole": "0hsSG0000002t8TxxQ",
                "reviewer": "003SG00000BTzxpxxD"
            }
        }
    }
}
```

## Properties

| Name                                 | Type                                                                                                           | Description                                                                              | Required or Optional | Available Version |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `assessmentQuestionsResponseDetails` | Map\<String, Object>                                                                                           | The details of the assessment questions response. Only available for Health Cloud users. | Optional             | 63.0              |
| `assessmentReasons`                  | [List\<AssessmentReasonInputRepresentation>](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-assessment-responses-assessment-reason-input.md) | Details of the assessment.                                                               | Optional             | 63.0              |
