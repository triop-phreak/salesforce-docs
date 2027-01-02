---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1794c818fad1737775232af0ee4da0be7e7413ec3f5ccbce75be5d57b7d6f161
title: ConnectApi.EngagementTopicOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/apex-connectapi-output-engagement-topic-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-engagement-topic-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d747a4570910584ee0d60a931c6d970ebfe27b63ae8aadb47779f7089671513
products:
  - Industry Solutions
---

# ConnectApi.EngagementTopicOutput

Output representation to create an engagement topic record.

| Property Name             | Type                                                                                                                                                                                                                                | Description                                                                               | Available Version |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ----------------- |
| `customFields`            | [List](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_list.htm#apex_methods_system_list)\<[`ConnectApi.EngagementCustomFieldsOutput`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-custom-field-output.md)> | The list of custom fields.                                                                | 56.0              |
| `engagementInteractionId` | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                        | The ID of the associated engagement interaction record.                                   | 55.0              |
| `id`                      | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                        | The engagement topic record ID.                                                           | 55.0              |
| `interactionSummary`      | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                        | The interaction summary of the EngagementTopic.                                           | 56.0              |
| `name`                    | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                        | The engagement topic record name.                                                         | 55.0              |
| `ownerId`                 | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                        | The Salesforce ID of the person who owns the engagement topic record.                     | 55.0              |
| `parentTopicId`           | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                        | The parent engagement topic record ID.                                                    | 55.0              |
| `processFailureReason`    | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                        | The process failure reason.                                                               | 55.0              |
| `processName`             | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                        | The name of the process executed during an engagement interaction.                        | 55.0              |
| `processStatus`           | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                        | The process status.                                                                       | 55.0              |
| `processType`             | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                        | The process type.                                                                         | 55.0              |
| `relatedPersonId`         | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                        | The related person ID.                                                                    | 55.0              |
| `topicId`                 | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                        | The engagement topic record ID that’s associated with the parent engagement topic record. | 55.0              |
