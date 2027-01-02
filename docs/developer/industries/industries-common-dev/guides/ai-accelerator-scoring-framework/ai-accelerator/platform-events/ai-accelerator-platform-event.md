---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9673d021d08226ab00de48f4935057236c46192ab7eac12f6e23a8cf521d9d5
title: AI Accelerator Platform Event
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-accelerator-scoring-framework/ai-accelerator/platform-events/ai-accelerator-platform-event.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/ai-accelerator-platform-event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a230ec7d35f677764f8808451f8bbb03eb8a50d0c112ea84f261df7b1c70fea
products:
  - Industry Solutions
---

# AI Accelerator Platform Event

Use the AIScoringStatusEvent event to notify subscribers after a scoring job is processed.

| Required Editions                                                                                                                                                                                                 |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Available in: Lightning Experience                                                                                                                                                                                |
| Available in Salesforce orgs when the admin settings for AI Accelerator and for the product related to the use case are enabled. The Salesforce org must have the CRM Plus license and the product’s CRM license. |

- **[AIScoringStatusEvent](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-aiscoringstatusevent.md)**

  Notifies subscribers when the scoring job started by the /services/data/{release version}/connect/aiaccelerator/predictions REST request, executed in asynchronous mode, is complete. This object is available in API version 55.0 and later.
