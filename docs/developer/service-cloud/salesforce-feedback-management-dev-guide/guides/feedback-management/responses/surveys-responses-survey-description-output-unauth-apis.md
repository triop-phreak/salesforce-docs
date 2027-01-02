---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76f9580552f30b2ad69a92db64794a4e7a45eb1b9daddf857dd53d8baafa06f6
title: Survey Description Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/responses/surveys-responses-survey-description-output-unauth-apis.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-responses-survey-description-output-unauth-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df7f41fcb29d97f096f32b0cca73dcd64e164b8952b580bb15fa135a3f4defbf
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
  "invitationUuid": "11845-39854594-3439",
  "flowInterviewState": "state1",
  "status": "Success",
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

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|String[]|Error messages for a failed request.|v1|
|`flowInterview​State`|String|State of the flow interview.|v1|
|`invitationId`|String|ID of the survey invitation that's related to the request.|v1|
|`invitationUuid`|String|Random ID of the survey invitation that’s generated for enhanced security.|v1|
|`languageCode`|String|Code of the language to get the survey page or question details.|v1|
|`navigation​Actions`|String|Available navigation actions on the survey page. Possible values are: <ul><li>`Back`—Go to the previous survey page.</li><li>`Next`—Go to the next survey page.</li></ul>|v1|
|`responseId`|String|ID of the survey response.|v1|
|`status`|String|Status of the API request. Possible values are: <ul><li>`Failure`—Survey unAuth Response API isn’t successfully run.</li><li>`Success`—Survey unAuth Response API is successfully run.</li></ul>|v1|
|`surveyDetail`|[Survey Detail Output](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-responses-survey-detail-output-unauth-apis.md)|All details of the page in the survey.|v1|
|`warnings`|String[]|Warnings for a request.|v1|

