---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8fbc17ec407544a9c4d273b15e98b2f580798dfafd2004146e61768f557bcfcb
title: survey-response (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/error-codes/surveys-unauth-apis-post-error-codes.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-unauth-apis-post-error-codes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33894c47dfe9452e903a779336452b159288f3a0fb02c080740aa39023343972
products:
  - Feedback Management
---

# survey-response (POST)

Listed are the error codes and error code messages associated with the Salesforce Feedback Management (SFM) unAuth Response APIs for the `survey-response` (POST) resource.

## Error Codes and Responses for the `survey-response` POST Resource

This table lists the HTTP response code descriptions that are unique to this resource.

|HTTP Response Code|Error Code|Description|
|------------------|----------|-----------|
|400|`INVALID_API_INPUT`|{recipientID} is invalid. Specify a recipientId of the type lead or contact, and try again.|
|400|`API_CURRENTLY_DISABLED`|The UnauthenticatedSurveyParticipation API isn’t enabled in your Salesforce org. Ask your Salesforce admin for help.|
|400|`API_CURRENTLY_DISABLED`|Your Salesforce org doesn’t have a default Experience Cloud site. Select the default Experience Cloud site from the Survey Settings page in Salesforce, or contact your Salesforce admin.|
|400|`MISSING_RECORD`|Specify an existing survey, or ensure that the survey is shared with a guest user, and try again.|
|400|`INVALID_INPUT_COMBINATION`|Specify a basic survey, and try again.|
|400|`INVALID_API_INPUT`|Either activate the specified survey, or specify an active survey, and try again.|
|400|`INVALID_API_INPUT`|The specified merge field access level isn’t supported. Specify a different merge field access level, and try again.|
|400|`INVALID_API_INPUT`|We couldn’t process the request. Specify valid inputs, and try again.|
|400|`MISSING_ARGUMENT`|The collectAnonymousResponse property is a required property. Specify the collectAnonymousResponse property, and try again.|
|400|`MISSING_RECORD`|The recipient ID provided in the survey doesn't exist in your org. {recipientId} or the related record isn’t shared with you.|
|401|`UNAUTHORIZED`|The access token has expired or isn’t authorized to access the SFM unAuth Response APIs.|
|500|`UNKOWN_EXCEPTION`|We couldn’t process the request because of an internal server error. Contact your Salesforce admin.|

