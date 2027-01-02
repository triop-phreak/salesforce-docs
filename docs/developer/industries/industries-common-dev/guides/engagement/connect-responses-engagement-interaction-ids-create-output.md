---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6353cc1c1241e33c0f12c713a9af61eea40df8002011bd720a5e603b023eebba
title: Engagement Interaction IDs Create Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/connect-responses-engagement-interaction-ids-create-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-engagement-interaction-ids-create-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79cad7183430da183e51c5d261bb6db049214065eccadd570d9abb9990b9f84a
products:
  - Industry Solutions
---

# Engagement Interaction IDs Create Output

Output representation of creating an engagement interaction.

| Property Name         | Type                                                                         | Description                                  | Filter Group and Version | Available Version |
| --------------------- | ---------------------------------------------------------------------------- | -------------------------------------------- | ------------------------ | ----------------- |
| `engagementAttendees` | [Engagements ID Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-service-excellence-id-output.md)[] | The engagement attendee details.             | Small, 55.0              | 55.0              |
| `engagementTopics`    | [Engagements ID Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-service-excellence-id-output.md)[] | The engagement topic details.                | Small, 55.0              | 55.0              |
| `id`                  | String                                                                       | The ID of the engagement interaction record. | Small, 55.0              | 55.0              |
