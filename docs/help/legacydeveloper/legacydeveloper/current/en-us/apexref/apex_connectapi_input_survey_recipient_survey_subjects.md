---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: f7845cebc5dbdbc695b80fe9dee1e6e4d048da132c6b23986171b490f0bc91f2
title: ConnectApi.AssociateRecordsWithRecipientInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_survey_recipient_survey_subjects.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_survey_recipient_survey_subjects.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09f71e774ee7845f3653cf54880c13137219f7756913b7383cfdf4535fe285e7
description: Records associated with the survey invitation.
---
# ConnectApi.AssociateRecordsWithRecipientInput

Records associated with the survey invitation.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| associateRecord​Ids | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<String> | ID of the associated records. | Required | 50.0 |
| recipientId | String | Participant ID with whose invitation the record should be associated. | Required | 50.0 |

#### See Also

- [ConnectApi.SurveyInvitationEmailInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_survey_email.htm "Survey invitation email.")