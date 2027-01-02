---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c83ade5b9b30e0f92628cd1e1e5b869b32e4050a9060c73091193d6b0d7cb87e
title: ConnectApi.EngagementsIdCreateOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/apex-connectapi-output-engagement-interaction-ids-create-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-engagement-interaction-ids-create-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 749e7a433cd3354be8f0ef3314311410e09c9f1e8552f5ff788ce04c35ad0f21
products:
  - Industry Solutions
---

# ConnectApi.EngagementsIdCreateOutput

Output representation to create an engagement interaction.

| Property Name         | Type                                                                                                                                                                      | Description                              | Available Version |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- | ----------------- |
| `engagementAttendees` | [List](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_list.htm#apex_methods_system_list)\<`ConnectApi.EngagementsIdOutput`> | The engagement attendee details.         | 55.0              |
| `engagementTopics`    | [List](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_list.htm#apex_methods_system_list)\<`ConnectApi.EngagementsIdOutput`> | The engagement topic details.            | 55.0              |
| `id`                  | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                              | ID of the engagement interaction record. | 55.0              |
