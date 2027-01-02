---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65f4fd5abc0158454ec6b026bf707b0dbbdf948127286171643a2b072ba0f51f
title: Common Platform Event
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/batch/batch-management-platform-event.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/batch-management-platform-event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d79118f3585580fab05a5a84bf656ac338daafca939c1062214da488a8ffaf5
products:
  - Industry Solutions
---

# Common Platform Event

Batch Management jobs and Data Processing Engine definitions are run using invocable actions in Flows. Use the BatchJobStatusChanged event to notify subscribers after a Batch Management job or a Data Processing Engine definition is processed in a flow.

| Required Editions                                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Available in: Lightning Experience                                                                                                                                  |
| Available in: [View product and edition availability for Data Processing Engine.](https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm)                |
| Available in: [View product and edition availability for Batch Management.](https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm) |

- **[BatchJobStatusChangedEvent](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-batchjobstatuschangedevent.md)**

  Notifies subscribers of when a batch job is completed in a flow. This object is available in API version 51.0 and later.
