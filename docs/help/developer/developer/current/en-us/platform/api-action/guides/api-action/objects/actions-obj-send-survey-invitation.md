---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40aeaf8c815c8e985d9e7813f23dd1b6e97059a3808ed4860df3cf202accae41
title: Send Survey Invitation Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-send-survey-invitation.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-send-survey-invitation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60b1b8197d0fe98906ab59e9455e816d970c682d9210beaed15484974c48a39b
products:
  - Salesforce Platform
---

# Send Survey Invitation Actions

Send email survey invitations to leads, contacts, and users in your org based on an action. For example, send a survey invitation when a customer support case closes.

This action is available in API version 47.0 and later.

## Special Access Rules

To access the Send Survey Invitation action, you must have the Feedback Management Survey Response Pack and the Salesforce org enabled with Surveys.

## Supported REST HTTP Methods

**URI:** `/services/data/v47.0/actions/standard/sendSurveyInvitation`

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
|`recipient`|reference|Required. Salesforce ID of the record that the survey invitation is sent to. The record can be a user (internal invitation) or a contact or a lead (external invitation via community).|
|`surveyName`|string|Required. Developer name of the survey that the invitation is sent for.|
|`surveyQuestionName`|string|Developer name of the question that's sent using the invitation.|
|`surveySubjectEntity`|reference|ID of the record that associates the invitation record with another record.|

## Outputs

None.

## Example

**GET**

This example shows how to get information about the Send Survey Invitation action type.

```nolang
curl --include --request GET \
--header "Authorization: Authorization: Bearer 00DR...xyz" \
--header "Content-Type: application/json" \
"https://instance.salesforce.com/services/data/v47.0/actions/standard/sendSurveyInvitation"
```

**POST**

Here's a request for the send survey invitation action.

```nolang
{
   "inputs":[{
      "surveyName" : "FlowActionSend",
      "recipient"  : "003RO0000037IRvYAM",
      "autoExpiryDays" : 6
   }]
}
```

Here's a response for the send survey invitation action.

```nolang
[
   {
      "actionName" : "sendSurveyInvitation",
      "errors" : null,
      "isSuccess" : true,
      "outputValues" : null
   }
]
```

**See Also**  


-   [*Salesforce Help*: Send Survey Invitations Using Process Builder](https://help.salesforce.com/s/articleView?id=platform.process_action_send_survey_invite.htm&type=5)

