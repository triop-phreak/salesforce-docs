---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2b3567b23a480fa53a124b8eb69ff6cafeaa87b69256d3c55bf4183a3381adf
title: Survey Description Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/responses/connect-responses-survey-description-output.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-responses-survey-description-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a08f1cbdee6cdf1c048fe6c28acbbef3bf4f28dd3f311c47cc0f499a02c3a8f9
products:
  - Feedback Management
---

# Survey Description Output

Output representation of the response to the Start Survey request.

## JSON Example

```nolang
{
  "languageCode": "en",
  "invitationId": "0Kixx0000004MWaCAM",
  "flowInterviewState": "state1",
  "status": "Success",
  "isPartiallyCmplSurveyLoaded": false,
  "surveyDetail": {
    "label": "Survey01",
    "name": "Survey01",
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
    }
  },
  "navigationActions": [
    "Next"
  ],
  "responseId": "0Myxx0000004CYqCAM",
  "errors": [],
  "warnings": []
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|String[]|Error messages for a failed request.|Small, 56.0|56.0|
|`flowInterview​State`|String|State of the flow interview.|Small, 56.0|56.0|
|`invitationId`|String|ID of the survey invitation that's related to the request.|Small, 56.0|56.0|
|`isPartially​CmplSurvey​Loaded`|Boolean|Indicates whether a partially completed survey is loaded (`true`) or a new survey is started (`false`).|Small, 63.0|63.0|
|`languageCode`|String|Code of the language that the survey is created in.|Small, 56.0|56.0|
|`navigation​Actions`|String|Available navigation actions on the survey page. Possible values are: <ul><li>`Back`—Go to the previous survey page.</li><li>`Next`—Go to the next survey page.</li></ul>|Small, 57.0|57.0|
|`responseId`|String|ID of the survey response.|Small, 57.0|57.0|
|`status`|String|Status of the API request. Possible values are: <ul><li>`Failure`—Survey Response API isn’t successfully run.</li><li>`Success`—Survey Response API is successfully run.</li></ul>|Small, 56.0|56.0|
|`surveyDetail`|[Survey Detail Output](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-responses-survey-detail-output.md)|All details of the page in the survey.|Small, 56.0|56.0|
|`warnings`|String[]|Warnings for a request.|Small, 56.0|56.0|

