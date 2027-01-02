---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7bdf38fe89d04aa5bec12f37f667aa23963ab0bc35fe753c110811317729bd30
title: Batch Management Tooling API Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/batch/batch-management-setup-object.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/batch-management-setup-object.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77e25dbcae1aa7d148e52a8df1aa1a389deb56ed84dd1ac47af17b231100b85c
products:
  - Industry Solutions
---

# Batch Management Tooling API Objects

You can use the Batch Management Tooling API object to view the settings of Batch Management jobs.

| Required Editions                                                                                                                              |
| ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Available in: Lightning Experience                                                                                                             |
| Available in: [View product and edition availability.](https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm) |

Tooling API objects let you interact with metadata for declarative development. For example, you can create your own version of Setup.

- **[BatchDataSource](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-batchdatasource.md)**

  Represents the source of information from which a batch job retrieves records for processing. This object is available in API version 66.0 and later.

- **[BatchDataSrcFilterCriteria](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-batchdatasrcfiltercriteria.md)**

  Represents the details of a condition in the filter criteria used to retrieve records from the data source of a batch job. This object is available in API version 66.0 and later.

- **[BatchProcessJobDefinition](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-batchprocessjobdefinition.md)**

  Represents the details of a Batch Management job. This object is available in API version 51.0 and later.
