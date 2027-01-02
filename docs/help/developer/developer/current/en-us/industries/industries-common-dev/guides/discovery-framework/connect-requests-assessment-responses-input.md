---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91389b4e01c4d552718b071e2f7b2f033e94e48ae0eb3c9e28e7b0d6bb5ab4cc
title: Assessment Responses Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/discovery-framework/connect-requests-assessment-responses-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-assessment-responses-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6653604102a403225c6e096831de7f8148e525a7e15238604c1dc43ccd4cbd0
products:
  - Industry Solutions
---

# Assessment Responses Input

Input for assessment responses.

## JSON Example



```nolang
{
  "inputs": {
    "questionResponses": {
      "ootb__DF_API_MSelect1": "Y;N",
      "ootb__DF_API_MSelect2": "1;2;3",
      "ootb__DF_API_RG1": {
        "ootb__DF_API_Radio1": "Y",
        "ootb__DF_API_Radio2": "N",
        "ootb__DF_API_Radio3": "M"
      },
      "ootb__DF_API_Text": "TestingDF",
      "ootb__DF_API_Select1": "1",
      "ootb__DF_API_Select2": "w",
      "ootb__DF_API_EditBlock2": {
        "ootb__DF_API_Int": 5
      },
      "ootb__DF_API_Boolean": true,
      "ootb__DF_API_Formula": true
    }
  },
  "contextId": "0U3B00000004IhWKAU",
  "assessmentValues": {
    "Assessment.AssessmentStatus": "Completed"
  },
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
```

## Properties

| Name                | Type                                                                                           | Description                         | Required or Optional | Available Version |
| ------------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------- | -------------------- | ----------------- |
| `assessment​Values` | [Assessment Values Input>](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-assessment-responses-assessment-values-input.md)[] | Values of Assessment fields.        | Optional             | 60.0              |
| `contextId`         | String                                                                                         | Context record for the OmniScript.  | Optional             | 60.0              |
| `inputs`            | [Question Responses Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-question-responses-input.md)[]                     | Responses for Assessment Questions. | Optional             | 60.0              |
