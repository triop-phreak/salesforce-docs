---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f5a5279ce8714a7285100b25410b6623fbd3dbc347c1791e8a2d6db561efa6d
title: ConnectApi.SurveyInvitationEmailInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/input-classes/apex-connectapi-input-survey-email.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/apex-connectapi-input-survey-email.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb0dc9190983795f71726dc3d651b34f414f0fae01b6602281890997293f4e98
products:
  - Feedback Management
---

# ConnectApi.SurveyInvitationEmailInput

Survey invitation email.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`allowGuest​UserResponse`|Boolean|Specifies whether participants who don't have a Salesforce account can respond (`true`) or not (`false`).|Required|50.0|
|`allowParticipants​AccessTheirResponse`|Boolean|Specifies whether participants can see their responses (`true`) or not (`false`).|Required|50.0|
|`associateRecords​WithRecipients`|List\<[`ConnectApi.​AssociateRecordsWith​RecipientInput`](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/apex-connectapi-input-survey-recipient-survey-subjects.md)>|Maps each recipient with another record that must be associated with the recipient's survey invitation.|Optional|50.0|
|`body`|String|Content of the email. Specify the email body in case you don't specify an email template. The email body must contain one of these merge fields:<ul><li>To embed a link to launch the survey: [[SURVEY_INVITATION_URL]]</li><li>To embed a survey question: {{{SurveyQuestion.QuestionName}}} and {{{SurveyQuestion.QuestionHtmlContent}}}</li></ul>|Optional|50.0|
|`collectAnonymous​Response`|Boolean|Specifies whether participants can respond anonymously (`true`) or not (`false`).|Required|50.0|
|`communityId`|String|ID of the site that's used to open the survey for users outside your org.|Optional|50.0|
|`emailTemplateId`|String|ID of the Lightning email template that's used to send the survey invitation. The template must contain the required merge fields that embed either the survey link or a question in the email. Only Lightning email templates are used to send survey invitations.|Optional|50.0|
|`fromEmailAddress`|String|Email ID of the user or the org-wide email address associated with the user's profile.|Required|50.0|
|`invitation​ExpirationDate`|Datetime|Date on which the survey invitation expires.|Optional|50.0|
|`invitationOwner`|String|ID of the owner of the survey invitation records.|Optional|50.0|
|`isPersonal​Invitation`|Boolean|Specifies whether a unique invitation is created for each participant (`true`) or not (`false`). When a participant responds using a personal invitation, the response record is associated with the participant's Salesforce record.|Required|50.0|
|`recipient​Engagement​Contexts`|List\<[`ConnectApi.​RecipientEngagement​ContextInput`](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/apex-connectapi-input-survey-recipient-engagement-context.md)>|Maps each recipient with the context based on which the survey invitation is emailed.|Optional|50.0|
|`recipients`|List\<String>|List of up to 300 IDs of leads, contacts, or users to whom the survey invitation is emailed.|Required|50.0|
|`sendEmail​ThroughUma`|Boolean|Specifies whether to send the email through Marketing Cloud (`true`) or not (`false`). If unspecified, defaults to `false`.|Optional|65.0|
|`shareInvitations​With`|List\<String>|IDs of the users with whom the survey invitation records must be shared. The invitation records are shared with Read access.|Optional|50.0|
|`subject`|String|Subject of the email. Specify the subject in case you don't specify an email template.|Optional|50.0|
|`surveyQuestion​Ids`|List\<String>|IDs of the questions that are embedded in the email. You can send an email invitation for questions of these types: Net Promoter Score (NPS), rating, and score.|Optional|50.0|

