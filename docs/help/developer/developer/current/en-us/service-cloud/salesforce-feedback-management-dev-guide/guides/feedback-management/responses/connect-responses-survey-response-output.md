---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9fd948ce09ab071084e0857a0d487f710bfa52cb7fe8886c609897c11b7de755
title: Survey Response Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/responses/connect-responses-survey-response-output.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-responses-survey-response-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6053848ce0fc18a039d6ab977832e7c5d4dcc920dbff6d4230a30406f99e59ae
products:
  - Feedback Management
---

# Survey Response Output

Output representation of the response to the Submit Survey request. The response includes the status of the survey response API and the Thank You page details in the survey.

## JSON Example

```nolang
{
  "languageCode": "en",
  "invitationId": "0Kixx0000004MWaCAM",
  "flowInterviewState": "state1",
  "status": "Success",
  "surveyPage": {
    "label": "Page 1",
    "name": "p_d84afb73_3a30_4a3f_aae7_b0478b3bb4ed",
    "surveyQuestions": [
      {
        "name": "q_856a997e_be2c_4ea3_b70d_7f6fb9cfbf4f",
        "label": "Good so Far !",
        "questionType": "ShortText",
        "responseDataType": "STRING",
        "isResponseRequired": false
      }
    ]
  },
  "navigationActions": [
    "Next",
    "Back"
  ],
  "responseId": "0Myxx0000004CYqCAM",
  "errors": []
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|String[]|Error messages for a failed request.|Small, 56.0|56.0|
|`flowInterview​State`|String|State of the flow interview.|Small, 57.0|57.0|
|`invitationId`|String|ID of the survey invitation that's related to the request.|Small, 57.0|57.0|
|`languageCode`|String|Code of the language that the survey is created in.|Small, 56.0|56.0|
|`navigation​Actions`|String|Available navigation actions on the survey page. Possible values are: <ul><li>`Back`—Go to the previous survey page.</li><li>`Next`—Go to the next survey page.</li></ul>|Small, 57.0|57.0|
|`responseId`|String|ID of the survey response.|Small, 57.0|57.0|
|`status`|String|Status of the API request. Possible values are: <ul><li>`Failure`—Survey Response API isn’t successfully run.</li><li>`Success`—Survey Response API is successfully run.</li></ul>|Small, 56.0|56.0|
|`surveyPage`|[Survey Question Page Output](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-responses-survey-question-page-output.md) OR  [Survey Thank You Page Output](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-responses-survey-thank-you-page-output.md)|Details of the question or the Thank You page.|Small, 56.0|56.0|

