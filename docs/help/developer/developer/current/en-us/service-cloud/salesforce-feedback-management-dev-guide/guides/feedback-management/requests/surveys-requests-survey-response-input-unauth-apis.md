---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a298ab5f985967bbd4232ed20c4c8ca42751fb94f5ceecdfe5b27ec0b5e3d434
title: Survey Response Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/requests/surveys-requests-survey-response-input-unauth-apis.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-requests-survey-response-input-unauth-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d8590aded3b3d70a7cecf0930c82c396f1c7c6cf3cc0741643e9f7841861057
products:
  - Feedback Management
---

# Survey Response Input

Input representation of the details of a survey response.

## JSON Example

Here’s an example for a single question.

```nolang
{
 "invitationId": "0Kixx0000004MWaCAM",
 "invitationUuid": "11845-39854594-3438",
 "surveyDeveloperName": "sample_survey",
 "languageCode": "en",
 "flowInterviewState" : "state1",
 "navigationAction" : "Next",
 "surveyPageResponses" : {
        "name" :  "p_ff794819_c0f0_4e0d_b357_29ca1694cfc4",
        "questionResponses" : [
            {
                "name": "q_113419b1_5d29_4bb9_8b10_e3fe324ae040",
                "questionType" : "MultiChoice",
                "responses" : [{"name" : "c_9775c2e5_9086_44a8_a5c9_89fdc886c99a"}, 
                                {"name" : "c_0f1f63cc_608a_4560_9d29_72b203f195f2"}]
            }
         ]
   }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`flowInterview​State`|String|State of the flow interview.|Required|v1|
|`invitationId`|String|ID of the survey invitation.|Required|v1|
|`invitationUuid`|String|Random ID of the survey invitation that’s generated for enhanced security.|Required|v1|
|`languageCode`|String|Code of the language to get the survey page or question details. Ensure the survey is shared to the participant in this specified language.|Optional|v1|
|`navigation​Action`|String|Available navigation actions on the survey page. Possible values are: <ul><li>`Back`—Navigate to the previous survey page.</li><li>`Next`—Navigate to the next survey page.</li></ul>|Required|v1|
|`survey​Developer​Name`|String|Name of the survey.|Required|v1|
|`surveyPage​Responses`|[Survey Page Response Input](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-requests-survey-page-response-input-unauth-apis.md)|Responses to the survey questions on a page.|Required|v1|

