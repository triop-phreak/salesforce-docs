---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78d85d1c5702273832dfa73a7ca01554b5327365c775aa77010f1232a1ea4a1f
title: Engagement Interaction Fetch Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/connect-responses-engagement-interaction-fetch-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-engagement-interaction-fetch-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 299abb9581a48de84c390fbd2e401fdf4b71a0f9e39db24e9d6d1738da12748d
products:
  - Industry Solutions
---

# Engagement Interaction Fetch Output

Output representation to fetch an engagement interaction record along with the status.

| Property Name           | Type                                                                                        | Description                               | Filter Group and Version | Available Version |
| ----------------------- | ------------------------------------------------------------------------------------------- | ----------------------------------------- | ------------------------ | ----------------- |
| `engagementInteraction` | [Engagement Interaction Details Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-engagement-interaction-output.md) | The details of an engagement interaction. | Small, 55.0              | 55.0              |
| `status`                | [Engagement Status Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-service-excellence-status-output.md)           | The status of an engagement.              | Small, 55.0              | 55.0              |
