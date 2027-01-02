---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: efc8433df677729b6c3c29e0fb4d6327867c0722adeac3f4bd7e42de4e36588c
title: ConnectApi.EngagementInteractionFetchOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/apex-connectapi-output-engagement-interaction-fetch-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-engagement-interaction-fetch-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10e5e1268691809797ad4fbbc39df974bdeb57f777f5300e2d73eb6080451bc5
products:
  - Industry Solutions
---

# ConnectApi.EngagementInteractionFetchOutput

Output representation to fetch an engagement interaction record along with the status.

| Property Name           | Type                                                                                                       | Description                               | Available Version |
| ----------------------- | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------- | ----------------- |
| `engagementInteraction` | [`ConnectApi.EngagementInteractionDetailsOutput`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-engagement-interaction-output.md) | The details of an engagement interaction. | 55.0              |
| `status`                | [`ConnectApi.EngagementStatusOutput`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-service-excellence-status-output.md)          | The status of an engagement.              | 55.0              |
