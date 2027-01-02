---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 290ac371999fd7f62d1a2d0d04cfa71f4c5fd80fa2efea2ae12d1e646c0c6f12
title: Engagement Topic Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/connect-responses-engagement-topic-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-engagement-topic-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa6e0c993dcbc9567ea2c040541a93d5918dcfdd8076b8e8240cc994130e8d0d
products:
  - Industry Solutions
---

# Engagement Topic Output

Output representation to create an engagement topic record.

| Property Name             | Type                                                                        | Description                                                                               | Filter Group and Version | Available Version |
| ------------------------- | --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `customFields`            | [Engagement Custom Fields Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-custom-field-output.md) | The list of custom fields.                                                                | Small, 56.0              | 56.0              |
| `engagementInteractionId` | String                                                                      | The ID of the associated engagement interaction record.                                   | Small, 55.0              | 55.0              |
| `id`                      | String                                                                      | The engagement topic record ID.                                                           | Small, 55.0              | 55.0              |
| `interactionSummary`      | String                                                                      | The interaction summary of the EngagementTopic.                                           | Small, 55.0              | 55.0              |
| `name`                    | String                                                                      | The engagement topic record name.                                                         | Small, 55.0              | 55.0              |
| `ownerId`                 | String                                                                      | The Salesforce ID of the person who owns the engagement topic record.                     | Small, 55.0              | 55.0              |
| `parentTopicId`           | String                                                                      | The parent engagement topic record ID.                                                    | Small, 55.0              | 55.0              |
| `processFailureReason`    | String                                                                      | The process failure reason.                                                               | Small, 55.0              | 55.0              |
| `processName`             | String                                                                      | The name of the process executed during an engagement interaction.                        | Small, 55.0              | 55.0              |
| `processStatus`           | String                                                                      | The process status.                                                                       | Small, 55.0              | 55.0              |
| `processType`             | String                                                                      | The process type.                                                                         | Small, 55.0              | 55.0              |
| `relatedPersonId`         | String                                                                      | The related person ID.                                                                    | Small, 55.0              | 55.0              |
| `topicId`                 | String                                                                      | The engagement topic record ID that’s associated with the parent engagement topic record. | Small, 55.0              | 55.0              |
