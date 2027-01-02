---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 604e0c4698040c902b37e1ed22f4801cd12816a247169cc0d9a2dea0b68da97e
title: Dynamic Send Survey Invitation Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-dynamic-send-survey-invitation.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-dynamic-send-survey-invitation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 984b7ff7b3e66edfd1dba3ffea4af1bc60e0c06a0eccef6dd6b7668a1561d72c
products:
  - Salesforce Platform
---

# Dynamic Send Survey Invitation Actions

Send customized notifications to users about important events or updates to the records that they're working on. For example, notify account owners when a case is created.

This action is available in API version 51.0 and later.

## Special Access Rules

To access the Dynamic Send Survey Invitation action, you must have the Feedback Management Survey Response Pack and the Salesforce org enabled with Surveys.

## Supported REST HTTP Methods

**URIs:**

-   Get the list of invocable actions for each available survey: `/services/data/v51.0/actions/custom/dynamicSendSurveyInvitation`
-   Send survey invitation by email by using the invocable action: `/services/data/v51.0/actions/custom/dynamicSendSurveyInvitation/surveyName`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`anonymousResponse`|boolean|Indicates whether the participant's name is recorded in the response record (`true`) or not (`false`).|
|`autoExpiryDays`|integer|Number of days remaining for the survey invitation to expire.|
|`emailTemplateName`|string|Developer name of the template that contains either the question or the survey link.|
|`isUnauthenticatedResponse`|boolean|Indicates whether the participant is required to authenticate before starting the survey (`true`) or not (`false`).|
|`personalInvitation`|boolean|Indicates whether the invitation is specific to the recipient (`true`) or not (`false`).|
|`recipient`|reference|Required. Salesforce ID of the record that the survey invitation is sent to.|
|`recipientType`|string|Type of the survey recipient.|
|`surveyQuestionName`|string|Developer name of the question that's sent by using the invitation.|
|`surveySubjectEntity`|reference|ID of the record that associates the invitation record with another record.|

## Outputs

None.

## Example

**GET**

This example shows how to get information about the Dynamic Send Survey Invitation action type.

```nolang
curl --include --request GET \
--header "Authorization: Authorization: Bearer 00DR...xyz" \
--header "Content-Type: application/json" \
"https://instance.salesforce.com/services/data/v51.0/actions/custom/dynamicSendSurveyInvitation"
```

Here's a response that returns the list of invocable actions for each survey.

```nolang
{
  "actions" : [ {
    "label" : "flowsend",
    "name" : "flowsend",
    "type" : "SEND_SURVEY_DYNAMIC_INVOCABLE_ACTION",
    "url" : "/services/data/v51.0/actions/custom/dynamicSendSurveyInvitation/flowsend"
  }, {
    "label" : "survey2",
    "name" : "survey2",
    "type" : "SEND_SURVEY_DYNAMIC_INVOCABLE_ACTION",
    "url" : "/services/data/v51.0/actions/custom/dynamicSendSurveyInvitation/survey2"
  }, {
    "label" : "survey",
    "name" : "survey",
    "type" : "SEND_SURVEY_DYNAMIC_INVOCABLE_ACTION",
    "url" : "/services/data/v51.0/actions/custom/dynamicSendSurveyInvitation/survey"
  } ]
}
```

**POST**

Here's a request for the Dynamic Send Survey Invitation action.

```nolang
{
   "inputs":[{
      "recipient" : "003xx000004WpemAAC",
      "isUnauthenticatedResponse" : false,
      "autoExpiryDays" : 6
   }]
}
```

Here's a response for the Dynamic Send Survey Invitation action.

```nolang
[
   {
      "actionName" : "survey",
      "errors" : null,
      "isSuccess" : true,
      "outputValues" : null
   }
]
```

**See Also**  


-   [*Salesforce Help*: Send Survey Invitations Using Flows](https://help.salesforce.com/s/articleView?id=xcloud.concept_send_invitation_flow_builder.htm&type=5)

