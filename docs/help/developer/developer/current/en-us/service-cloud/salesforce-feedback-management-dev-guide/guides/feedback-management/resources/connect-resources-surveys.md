---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b210fac5b159c8e0222d6ee2c2774a0093d639349a6d1cfe1fce059a7fc18d6c
title: Surveys Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/resources/connect-resources-surveys.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-resources-surveys.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad7da310ac076dbdd1046f71fb4f4823485fe839af242e6417646461a08c60b5
products:
  - Feedback Management
---

# Surveys Resources

Understand customer feedback as it evolves over time by engaging customers and users with relevant, personalized surveys. Incorporate survey data into your feedback management process and gain actionable insights at every stage of the customer lifecycle.

**note:** Salesforce Feedback Management (SFM) Business API performance can be impacted if a POST request exceeds 5,400 calls per minute and if a PATCH request exceeds 2,700 calls per minute at the org level. For more rate limit information, see [Connect REST API Limits](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_rate_limits.htm).

Available resources are:

|Resource|Description|
|--------|-----------|
|[`/connect/surveys/SURVEY_ID/survey-invitation-emails`](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-resources-survey-invitation-emails.md)  Where `SURVEY_ID` is a variable.|Email survey invitations to up to 300 participants. You can email leads, contacts, or users in your org. Either a link to launch the survey or a question can be embedded in the email invitations.|
|[`/connect/surveys/SURVEY_ID/survey-response`](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-resources-create-submit-surveys.md)  Where `SURVEY_ID` is a variable.|Create responses using the invitation configuration details and initiate the process of submitting the survey responses by making a POST request. Submit the survey responses using the PATCH request.|
|[`/connect/surveys/SURVEY_ID/invitation​/SURVEY_INVITATION_ID/survey-response`](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-resources-create-submit-surveys-using-invitation-id.md)  Where `SURVEY_ID` and `SURVEY_INVITATION_ID` are variables.|Initialize the process of submitting survey responses and return the details of the first page of the survey by making a POST request. Submit the survey responses using the PATCH request.|

-   **[Salesforce Surveys Invitation Emails Resource](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-resources-survey-invitation-emails.md)**  


    Email survey invitations to up to 300 participants. You can email leads, contacts, or users in your org. Either a link to launch the survey or a question can be embedded in the email invitations.

-   **[Survey Responses Using Invitation Configurations (POST, PATCH)](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-resources-create-submit-surveys.md)**  


    Create responses using the invitation configuration details and initiate the process of submitting the survey responses by making a POST request. Submit the survey responses using the PATCH request. You can create a survey to collect data from customers, employees, or other people whose feedback you need. The survey responses are stored in the SurveyResponse object and the responses to individual questions in the SurveyQuestionResponse object.

-   **[Surveys Responses Using Invitation ID (POST, PATCH)](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-resources-create-submit-surveys-using-invitation-id.md)**  


    Initialize the process of submitting survey responses and return the details of the first page of the survey by making a POST request. Submit the survey responses using the PATCH request. You can create a survey to collect data from customers, employees, or other people whose feedback you need. The survey responses are stored in the SurveyResponse object and the responses to individual questions in the SurveyQuestionResponse object.


