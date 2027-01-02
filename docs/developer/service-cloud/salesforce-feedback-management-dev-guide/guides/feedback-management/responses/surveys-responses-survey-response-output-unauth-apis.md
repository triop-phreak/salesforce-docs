---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa573e7b788b0c2888be5584e4033213b017c660489f37c47423410e052d1bdd
title: Survey Response Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/responses/surveys-responses-survey-response-output-unauth-apis.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-responses-survey-response-output-unauth-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d404b9d355014b3d1066e2079fb4d93806e347dffe34ef5bec7f737b8ba9cecf
products:
  - Feedback Management
---

# Survey Response Output

Output representation of the response to the Submit Survey request. The response includes the status of the survey unAuth response API and the Thank You page details in the survey.

## JSON Example

```nolang
{
    "languageCode": "en",
    "invitationId": "0Kixx0000004MWaCAM",
    "invitationUuid": "11845-39854594-3438",
    "flowInterviewState": "state1",
    "status": "Success",
    "surveyPage": {
        "label": "Page 2",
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
|`surveyPage`|[Survey Question Page Output](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-responses-survey-question-page-output-unauth-apis.md) OR  [Survey Thank You Page Output](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-responses-survey-thank-you-page-output-unauth-apis.md)|Details of the question or the Thank You page.|v1|

