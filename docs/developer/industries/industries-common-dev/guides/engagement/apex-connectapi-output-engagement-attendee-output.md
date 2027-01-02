---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e419927d5fa5928202034847bb1fe52dea46042d3a53924ba6774647c4543a9
title: ConnectApi.EngagementAttendeeDetailsOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/apex-connectapi-output-engagement-attendee-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-engagement-attendee-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc834a7d8aa91e63e3d24ff2bbce1a7bddd56fe62e15a4bd83532f8725e9971b
products:
  - Industry Solutions
---

# ConnectApi.EngagementAttendeeDetailsOutput

Output representation to create an engagement attendee record.

| Property Name             | Type                                                                                                                                                                                                                                | Description                                                                         | Available Version |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ----------------- |
| `customFields`            | [List](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_list.htm#apex_methods_system_list)\<[`ConnectApi.EngagementCustomFieldsOutput`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-custom-field-output.md)> | The list of custom fields.                                                          | 56.0              |
| `endDateTime`             | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                        | The end date and time of an engagement interaction.                                 | 55.0              |
| `engagementInteractionId` | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                        | The ID of the engagement interaction associated with an engagement attendee record. | 55.0              |
| `externalAttendeeId`      | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                        | The external attendee ID.                                                           | 55.0              |
| `id`                      | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                        | The engagement attendee record ID.                                                  | 55.0              |
| `internalAttendeeId`      | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                        | The internal attendee ID.                                                           | 55.0              |
| `isAuthenticated`         | [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_boolean.htm#apex_methods_system_boolean)                                                                                     | The value of the IsAuthenticated field for an EngagementAttendee.                   | 56.0              |
| `isVerified`              | [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_boolean.htm#apex_methods_system_boolean)                                                                                     | The value of the IsVerified field for an EngagementAttendee.                        | 56.0              |
| `ownerId`                 | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                        | The Salesforce ID of the person who owns the engagement attendee record.            | 55.0              |
| `role`                    | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                        | The role of the EngagementAttendee.                                                 | 56.0              |
| `startDateTime`           | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                        | The start date and time of an engagement interaction.                               | 55.0              |
| `verificationTime`        | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                        | The value of the VerificationTime field for an EngagementAttendee.                  | 56.0              |
