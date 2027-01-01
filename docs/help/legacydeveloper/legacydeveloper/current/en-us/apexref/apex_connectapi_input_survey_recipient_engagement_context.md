---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: c8909e75b43ea2a4a86747e3f430c75503ce538a7ebe6e32a6334cb1613fb9b4
title: ConnectApi.RecipientEngagementContextInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_survey_recipient_engagement_context.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_survey_recipient_engagement_context.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 467adabbb7dd876bff3878961cc8df1acacf31e13aedb2c3406d6f8de6b50061
description: Context based on which the survey invitation is sent to a participant.
---
# ConnectApi.RecipientEngagementContextInput

Context based on which the survey invitation is sent to a participant.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| recipient​Engagement​Context | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, String> | Map each recipient with the context based on which the survey invitation is emailed. | Required | 50.0 |
| recipientId | String | Participant ID with whom the engagement context should be associated. | Required | 50.0 |

#### See Also

- [ConnectApi.SurveyInvitationEmailInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_survey_email.htm "Survey invitation email.")