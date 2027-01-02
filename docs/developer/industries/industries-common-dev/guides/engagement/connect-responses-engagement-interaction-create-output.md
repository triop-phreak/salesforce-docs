---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b4403f6c3b2f3314793fccc6e28fb2806bdf628326f41f4dbc2b05b2771441e
title: Engagement Interaction Create Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/connect-responses-engagement-interaction-create-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-engagement-interaction-create-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f71256ca55f8645117a5eaa5f049d6f532184d38f75028599bc57350a8c97aa
products:
  - Industry Solutions
---

# Engagement Interaction Create Output

Output representation for creating an engagement interaction record.

| Property Name           | Type                                                                                          | Description                                                                                  | Filter Group and Version | Available Version |
| ----------------------- | --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `engagementInteraction` | [Engagements ID Create Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-engagement-interaction-ids-create-output.md) | Details about the engagement interaction, the engagement attendee, and the engagement topic. | Small, 55.0              | 55.0              |
| `status`                | [Engagement Status Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-service-excellence-status-output.md)             | Status of an engagement interaction create request.                                          | Small, 55.0              | 55.0              |
