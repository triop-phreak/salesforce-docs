---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 431f62f0f9e32451cabcf6dd156a5804b03e1081d46605e90560cb3cd7de22ea
title: Monitor Workflow Services
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/batch/monitor-workflow-services-dev-overview.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/monitor-workflow-services-dev-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 131a696baa1b848875791c1b85126214e6c56b11b85334a050cbbeb756439721
products:
  - Industry Solutions
---

# Monitor Workflow Services

The Monitor Workflow Services standard objects can be used to track the run of Data Processing Engine definitions and Batch Management jobs. During a run, you can view details about each part that the run is broken down into. After the run is complete, you can view its status and the records which weren't processed during the run.

| Required Editions                                                                                                                                                       |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Available in: Lightning Experience                                                                                                                                      |
| Available in: Monitor Workflow Services is available with Enterprise, Unlimited, and Performance Editions where Data Processing Engine or Batch Management is available |

The objects of Monitor Workflow Services aren't available in Object Manager of your Salesforce org.

- **[BatchJob](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-batchjob.md)**

  Represents an instance of a batch job that is either running and has been run. This object is available in API version 51.0 and later.

- **[BatchJobPart](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-batchjobpart.md)**

  Represents one part of a batch job. This object is available in API version 51.0 and later.

- **[BatchJobPartFailedRecord](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-batchjobpartfailedrecord.md)**

  Represents records that a batch job part couldn't successfully process. This object is available in API version 51.0 and later.
