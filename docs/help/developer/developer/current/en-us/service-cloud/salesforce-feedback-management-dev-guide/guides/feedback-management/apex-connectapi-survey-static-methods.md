---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c75708cab83ce3a19b191bdded605f45bc9b5e63415d88e00567022989e3dc3
title: Surveys Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/apex-connectapi-survey-static-methods.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/apex-connectapi-survey-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f6db295e1f480d88e49286f2f35177e7d7138fdbd54e26229a446c0638def8d
products:
  - Feedback Management
---

# Surveys Class

Send survey invitations by email.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_connect_api.htm)

## Surveys Methods

These methods are for `Surveys`. All methods are static.

## `sendSurveyInvitationEmail(surveyID, SurveyEmailInput)`

Email survey invitations to up to 300 participants. You can email either leads, contacts, or users in your org. Either a link to launch the survey or a question can be embedded in the email invitations.

### API Version

50.0

### Requires Chatter

No

### Signature

`public static ConnectApi.SurveyInvitationEmailOutput sendSurveyInvitationEmail(String surveyID, ConnectApi.SurveyInvitationEmailInput SurveyEmailInput)`



### Parameters

- _surveyID_

    - : Type: String

      ID of the survey.

- _SurveyEmailInput_

    - : Type: [`ConnectApi.SurveyInvitationEmailInput`](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/input-classes/apex-connectapi-input-survey-email.md)

      A `ConnectApi.SurveyInvitationEmailInput` object.

### Return Value

Type: [`ConnectApi.SurveyInvitationEmailOutput`](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/output-classes/apex-connectapi-output-survey-email.md)

