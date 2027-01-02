---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 386fd5f33840b63968e90b695b4b2294ef8b045a7dc52685b079ea617fc7c173
title: ConnectApi.EngagementsCreateOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/apex-connectapi-output-engagement-interaction-create-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-engagement-interaction-create-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f3eeaf818f0d14cd34d588b78ff97ac087577a1bef495397fe542be49bb4a60
products:
  - Industry Solutions
---

# ConnectApi.EngagementsCreateOutput

Output representation to create an engagement record along with the status.

| Property Name           | Type                                                                                                          | Description                                                                                  | Available Version |
| ----------------------- | ------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ----------------- |
| `engagementInteraction` | [`xConnectApi.EngagementsIdCreateOutput`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-engagement-interaction-ids-create-output.md) | Details about the engagement interaction, the engagement attendee, and the engagement topic. | 55.0              |
| `status`                | [`ConnectApi.EngagementStatusOutput`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-service-excellence-status-output.md)             | Status of an engagement interaction create request.                                          | 55.0              |
