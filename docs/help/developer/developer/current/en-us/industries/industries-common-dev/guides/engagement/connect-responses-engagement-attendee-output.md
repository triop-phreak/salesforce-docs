---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6e6419af7c2450612fbcd7c363afd70319a69f60dc9cecec5875c142158b977
title: Engagement Attendee Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/connect-responses-engagement-attendee-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-engagement-attendee-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e65bdd631db08b48547fcd271b3a080744228bd4b96bf10048d5437a7f7e9f3f
products:
  - Industry Solutions
---

# Engagement Attendee Output

Output representation to create an engagement attendee record.

| Property Name             | Type                                                                        | Description                                                                         | Filter Group and Version | Available Version |
| ------------------------- | --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `customFields`            | [Engagement Custom Fields Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-custom-field-output.md) | The list of custom fields.                                                          | Small, 56.0              | 56.0              |
| `endDateTime`             | String                                                                      | The end date and time of an engagement interaction.                                 | Small, 55.0              | 55.0              |
| `engagementInteractionId` | String                                                                      | The ID of the engagement interaction associated with an engagement attendee record. | Small, 55.0              | 55.0              |
| `externalAttendeeId`      | String                                                                      | The external attendee ID.                                                           | Small, 55.0              | 55.0              |
| `id`                      | String                                                                      | The engagement attendee record ID.                                                  | Small, 55.0              | 55.0              |
| `internalAttendeeId`      | String                                                                      | The internal attendee ID.                                                           | Small, 55.0              | 55.0              |
| `isAuthenticated`         | Boolean                                                                     | The value of the IsAuthenticated field for an EngagementAttendee.                   | Small, 55.0              | 55.0              |
| `isVerified`              | Boolean                                                                     | The value of the IsVerified field for an EngagementAttendee.                        | Small, 55.0              | 55.0              |
| `ownerId`                 | String                                                                      | The Salesforce ID of the person who owns the engagement attendee record.            | Small, 55.0              | 55.0              |
| `role`                    | String                                                                      | The role of the EngagementAttendee.                                                 | Small, 55.0              | 55.0              |
| `startDateTime`           | String                                                                      | The start date and time of an engagement interaction.                               | Small, 55.0              | 55.0              |
| `verificationTime`        | String                                                                      | The value of the VerificationTime field for an EngagementAttendee.                  | Small, 55.0              | 55.0              |
