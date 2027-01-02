---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bbf1531147d0f9c9c7a0a63ce55ca8e4f78195df5d257e2ca25c75e56f9c8ce
title: Surveys Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-survey-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-survey-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e450f1aa43b345aec5a3f2b7969c88b52cadb50c02165d2c4fc6b8187b7beda
products:
  - Salesforce Platform
---

# Surveys Class

Send survey invitations by email.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## Surveys Methods

These methods are for `Surveys`. All methods are static.

-   **[sendSurveyInvitationEmail(surveyID, SurveyEmailInput)](#sendsurveyinvitationemailsurveyid-surveyemailinput)**  


    Email survey invitations to up to 300 participants. You can email either leads, contacts, or users in your org. Either a link to launch the survey or a question can be embedded in the email invitations.


### `sendSurveyInvitationEmail(surveyID, SurveyEmailInput)`

Email survey invitations to up to 300 participants. You can email either leads, contacts, or users in your org. Either a link to launch the survey or a question can be embedded in the email invitations.

#### API Version

50.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.SurveyInvitationEmailOutput sendSurveyInvitationEmail(String surveyID, ConnectApi.SurveyInvitationEmailInput SurveyEmailInput)`



#### Parameters

- _surveyID_

    - : Type: String

      ID of the survey.

- _SurveyEmailInput_

    - : Type: [`ConnectApi.SurveyInvitationEmailInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-survey-email.md)

      A `ConnectApi.SurveyInvitationEmailInput` object.

#### Return Value

Type: [`ConnectApi.SurveyInvitationEmailOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-survey-email.md)

