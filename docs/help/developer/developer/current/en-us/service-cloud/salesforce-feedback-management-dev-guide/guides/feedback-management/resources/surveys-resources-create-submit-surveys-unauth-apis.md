---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1e56d68fef9a2e501ebda381a2a48d768328888cbbc49c35d36a104654dd305
title: Survey Responses Using Invitation Configurations (POST, PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/resources/surveys-resources-create-submit-surveys-unauth-apis.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-resources-create-submit-surveys-unauth-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 824b348d7c08ae334ce148d57b1f20b8ac4887bf81420c4b0fdf24c986ae19ab
products:
  - Feedback Management
---

# Survey Responses Using Invitation Configurations (POST, PATCH)

Create responses using the invitation configuration details and initiate the process of submitting the survey responses by making a POST request. Submit the survey responses using the PATCH request.

**note:** Salesforce Feedback Management Business API performance can be impacted if a POST request exceeds 3600 calls per minute and if a PATCH request exceeds 1800 calls per minute at the organization level.

You can create a survey to collect data from customers, employees, or other people whose feedback you need. The survey responses are stored in the SurveyResponse object and the responses to individual questions in the SurveyQuestionResponse object.

## Resource

```nolang
/<MyDomainURL>/<AppPrefix>/survey-response
```

## Resource Example

```nolang
https://yourInstance.salesforce-scrt.com​/surveys/v1/survey-response
```

## Available Version

v1

## Requires Chatter

No

## HTTP Methods

PATCH, POST

**note:** The HTTP header request format only accepts `Content-Type: application/json`.

## Special Access Rules

The Feedback Management - Growth license is required to use this resource.

**note:** Ensure the survey is shared to the guest profile from Sharing Settings in Salesforce Setup.

## Authorization

Use the bearer token from the [accessToken](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/salesforce-surveys-get-access-token-unauth-apis.md) request.

```nolang
Authorization: Bearer <accessToken>
```

## Merge Fields Setup

To use the participant or associated record merge fields, ensure these prerequisites are met.

-   Access level for merge fields is set to System Context - Enforce record-level access. See [Select the Access Level for Merge Fields](https://help.salesforce.com/s/articleView?id=xcloud.task_merge_fields_access.htm&type=5).
-   Share the records used in merge fields to the guest profile from Sharing Settings in Salesforce Setup.

**See Also**  


-   [Salesforce Help: Assign Permissions to Guest Users to Respond to Surveys](https://help.salesforce.com/s/articleView?id=xcloud.task_allow_guest_survey_create_permission.htm&type=5)

## Request Body for POST

### Root XML tag

`<SurveyDescriptionInput>`

### JSON Example

```nolang
{
    "languageCode": "en",
    "surveyDeveloperName": "sample_survey",
    "invitationSettings" : {
      "recipientId": "003RM000008DecmYAC",
      "collectAnonymousResponse" : false,
      "invitationExpirationDate":"2023-07-31T21:32:54Z"
    }
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`invitation​Settings`|[Survey Invitation Settings Input](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/requests/surveys-requests-survey-invitation-settings-input-unauth-apis.md)|Invitation settings of the survey.|Required|v1|
|`languageCode`|String|Code of the language to get the survey page or question details. Ensure the survey is shared to the participant in this specified language.|Optional|v1|
|`survey​Developer​Name`|String|Name of the survey.|Required|v1|
|`recipient​Engagement​Context`|Map\<String, String>|Engagement context settings for a recipient of the survey.|Optional|v1|
|`related​RecordIds`|String[]|IDs of the records that are related to the survey.|Optional|v1|
|`static​MergeFields`|Map\<String, String>|Map of static merge field values.|Optional|v1|

## Response Body for POST

[Survey Description Output](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/responses/surveys-responses-survey-description-output-unauth-apis.md)

## Request Body for PATCH

### Root XML tag

`<SurveyResponseInput>`

### JSON Example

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

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`flowInterview​State`|String|State of the flow interview.|Required|v1|
|`invitationId`|String|ID of the survey invitation.|Required|v1|
|`invitationUuid`|String|Random ID of the survey invitation that’s generated for enhanced security.|Required|v1|
|`languageCode`|String|Code of the language to get the survey page or question details. Ensure the survey is shared to the participant in this specified language.|Optional|v1|
|`navigation​Action`|String|Available navigation actions on the survey page. Possible values are: <ul><li>`Back`—Navigate to the previous survey page.</li><li>`Next`—Navigate to the next survey page.</li></ul>|Required|v1|
|`survey​Developer​Name`|String|Name of the survey.|Required|v1|
|`surveyPage​Responses`|[Survey Page Response Input](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/requests/surveys-requests-survey-page-response-input-unauth-apis.md)|Responses to the survey questions on a page.|Required|v1|

## Response Body for PATCH

[Survey Response Output](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/responses/surveys-responses-survey-response-output-unauth-apis.md)

