---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32cc2e2677c6fbde2cdd5bd78892c7206c1ad31050a3b390f0b702f76e21fe26
title: Assessment Values Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/discovery-framework/connect-requests-assessment-responses-assessment-values-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-assessment-responses-assessment-values-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52316e550423a6853d42cf1bfe99c10b2d269907fd480bfc268c8708377c4708
products:
  - Industry Solutions
---

# Assessment Values Input

Input representation of the assessment value of Assessment Response request.

## JSON Example



```nolang
{
    "assessmentValues": {
        "Assessment.AssessmentStatus": "Completed",
        "completedDateTime": "2024-10-23T14:45:29.123+05:30",
        "assessor": "001SG00000laIWPYA2",
        "identifier": "Test identifier",
        "assessmentDetails": {
            "assessmentReasons": [
                {
                    "referenceRecord": "0jySG0000000qRdYAI"
                },
                {
                    "referenceRecord": "0SqSG00000005HR0AY"
                },
                {
                    "referenceRecord": "0kmSG0000000n7BYAQ",
                    "referenceValue": "Medication Request sample"
                },
                {
                    "referenceValue": "Reference Record not present"
                }
            ],
            "assessmentQuestionsResponseDetails": {
                "First_Name": {
                    "originType": "Auto",
                    "reviewerRole": "0hsSG0000002t8TYAQ",
                    "reviewer": "003SG00000BTzxpYAD"
                },
                "Last_Name": {
                    "originType": "Auto",
                    "reviewerRole": "0hsSG0000002t8TYAQ",
                    "reviewer": "003SG00000BTzxpYAD"
                },
                "Email": {
                    "originType": "Auto",
                    "reviewerRole": "0hsSG0000002t8TYAQ",
                    "reviewer": "003SG00000BTzxpYAD"
                },
                "Phone": {
                    "originType": "Auto",
                    "reviewerRole": "0hsSG0000002t8TYAQ",
                    "reviewer": "003SG00000BTzxpYAD"
                },
                "Multi_Select": {
                    "originType": "Auto",
                    "reviewerRole": "0hsSG0000002t8TYAQ",
                    "reviewer": "003SG00000BTzxpYAD"
                }
            }
        }
    }
}
```

## Properties

| Name                          | Type                                                                                                      | Description                                                                              | Required or Optional | Available Version |
| ----------------------------- | --------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `Assessment.AssessmentStatus` | String                                                                                                    | Status of the assessment.                                                                | Optional             | 60.0              |
| `assessmentDetails`           | [AssessmentDetailsInputRepresentation](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-assessment-responses-assessment-details-input.md) | Metadata of the Assessment Questions.                                                    | Optional             | 63.0              |
| `assessor`                    | String                                                                                                    | Person who carried out the assessment and recorded the responses.                        | Optional             | 63.0              |
| `completedDateTime`           | Integer                                                                                                   | The date and time when the assessment was completed.                                     | Optional             | 63.0              |
| `identifier`                  | String                                                                                                    | Unique identifier of a completed or partially completed assessment in the source system. | Optional             | 63.0              |
