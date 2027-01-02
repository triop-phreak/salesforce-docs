---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa65412df9cf712f0d2e37b308e0ed2bdbbe81c09e0586506514dfd15c0feab4
title: AI Relationship Research Business APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/ai-relationship-research-apis-overview.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/ai-relationship-research-apis-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a60f35e2eff34679bb00c188e2ca600d0a391ebdaa6bc1ec5788e25c2e711f1b
products:
  - Industry Solutions
---

# AI Relationship Research Business APIs

Use AI Relationship Research Business APIs to programmatically generate and retrieve AI-powered relationship insights for your Salesforce records. The APIs let you trigger asynchronous research across CRM data, public web content, and Data 360 sources, poll for job completion, and retrieve the resulting relationship graph including objects, relationships, evidence, and source citations. Use these APIs to embed relationship intelligence into custom applications, automated workflows, and Agentforce experiences.

These sections list the available resources.

| Resource                                                                                                                                                 | Description                                                                                            |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| [`/connect/relationship-research/insights`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/connect-resources-relationship-insights.md) (GET, POST)                                            | Generate or retrieve relationship insights for a Salesforce record.                                    |
| [`/connect/relationship-research/insights/INSIGHT_ID/relationships/RELATIONSHIP_ID/dismiss`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/connect-resources-dismiss-relationship.md) (POST) | Dismiss a relationship from a relationship insight.                                                    |
| [`/connect/relationship-research/insights/INSIGHT_ID/entities/ENTITY_ID/crm-match`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/connect-resources-confirm-crm-match.md) (POST)             | Confirm or override the CRM record match associated with an object in a Relationship Research insight. |
| [`/connect/relationship-research/insights/jobs/JOB_ID`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/connect-resources-relationship-insights-job-status.md) (GET)                           | Retrieve the status of a relationship insight generation job.                                          |

- **[Resources](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/ai-relationship-research-business-apis-resources.md)**

  Learn more about the available AI Relationship Research API resources.

- **[Request Bodies](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/ai-relationship-research-business-apis-requests.md)**

  Learn more about the available request bodies of AI Relationship Research APIs.

- **[Response Bodies](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/ai-relationship-research-business-apis-responses.md)**

  Learn more about the available response bodies of AI Relationship Research APIs.
