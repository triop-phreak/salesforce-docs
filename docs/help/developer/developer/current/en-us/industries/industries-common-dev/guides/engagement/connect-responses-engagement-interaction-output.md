---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 007a3f72c9be8e80e34ea6ba3dfbfd8b7e594d2c7ac3d547b528925d07dd1207
title: Engagement Interaction Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/connect-responses-engagement-interaction-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-engagement-interaction-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fcd8a59091dc8fbece695f1ba34441dbcd1fd24f4a4d006673f032f092eea123
products:
  - Industry Solutions
---

# Engagement Interaction Output

Output representation to fetch an engagement interaction record.

| Property Name              | Type                                                                                    | Description                                                                                                      | Filter Group and Version | Available Version |
| -------------------------- | --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `attendeeAuthenticated`    | Boolean                                                                                 | Checks if the initiating attendee is authenticated.                                                              | Small, 55.0              | 55.0              |
| `attendeeVerificationTime` | String                                                                                  | The attendee verification time.                                                                                  | Small, 55.0              | 55.0              |
| `attendeeVerified`         | Boolean                                                                                 | Checks if the initiating attendee is verified.                                                                   | Small, 55.0              | 55.0              |
| `communicationChannel`     | String                                                                                  | The communication channel for an engagement interaction.                                                         | Small, 55.0              | 55.0              |
| `contextId`                | String                                                                                  | The context ID for an engagement interaction.                                                                    | Small, 55.0              | 55.0              |
| `customFields`             | [Engagement Custom Fields Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-custom-field-output.md)             | The list of custom fields.                                                                                       | Small, 56.0              | 56.0              |
| `duration`                 | String                                                                                  | The duration of an engagement interaction.                                                                       | Small, 55.0              | 55.0              |
| `endDateTime`              | String                                                                                  | The end date and time of an engagement interaction.                                                              | Small, 55.0              | 55.0              |
| `engagementAttendees`      | [Engagement Attendee Details Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-engagement-attendee-output.md)[] | The engagement attendee details.                                                                                 | Small, 55.0              | 55.0              |
| `engagementTopics`         | [Engagement Topic Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-engagement-topic-output.md)[]               | The engagement topic details.                                                                                    | Small, 55.0              | 55.0              |
| `externalIdentifierId`     | String                                                                                  | The external identifier ID of an engagement interaction.                                                         | Small, 55.0              | 55.0              |
| `id`                       | String                                                                                  | The engagement interaction ID.                                                                                   | Small, 55.0              | 55.0              |
| `initiatingAttendeeId`     | String                                                                                  | The initiating attendee ID.                                                                                      | Small, 55.0              | 55.0              |
| `mappedState`              | String                                                                                  | The mapped state for an engagement interaction.                                                                  | Small, 55.0              | 55.0              |
| `ownerId`                  | String                                                                                  | The owner ID of an engagement interaction.                                                                       | Small, 55.0              | 55.0              |
| `phoneNumber`              | String                                                                                  | The phone number of the caller.<br>Note: The phone number is used to get the context of the previous engagement. | Small, 57.0              | 57.0              |
| `reason`                   | String                                                                                  | The reason of the engagement interaction.                                                                        | Small, 55.0              | 55.0              |
| `sentiment`                | String                                                                                  | The sentiment of an initiating attendee.                                                                         | Small, 55.0              | 55.0              |
| `startDateTime`            | String                                                                                  | The start date and time of an engagement interaction.                                                            | Small, 55.0              | 55.0              |
| `status`                   | String                                                                                  | The status of an engagement interaction.                                                                         | Small, 55.0              | 55.0              |
| `type`                     | String                                                                                  | The type of an engagement interaction.                                                                           | Small, 55.0              | 55.0              |
