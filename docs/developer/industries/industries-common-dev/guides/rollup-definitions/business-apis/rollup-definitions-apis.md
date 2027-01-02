---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12773c959eaca236836f8f03c2517916b33f4ec00c924c3a2bc774d05b6fc592
title: Record Rollup Definitions Business APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/rollup-definitions/business-apis/rollup-definitions-apis.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/rollup-definitions-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44a94abe2ac8b64b67ba4cfc006d79b42fe51ba4e367de066df010a0c13848eb
products:
  - Industry Solutions
---

# Record Rollup Definitions Business APIs

Use the Record Rollup Definitions Business APIs to get a consolidated view of data for a specific record aggregation definition. You can sort data by name and arrange it in ascending or descending order.

## Available Resources

| Resource                                                                                                                                        | Description                                                                                                                                                      |
| ----------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`/connect/record-aggregation/{recordAggregationDefinitionId}/record-rollup-results`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/connect-resources-rollup-definitions.md) (POST) | Get rollup results for a specific record aggregation definition. Sort the data by name and arrange it in ascending or descending order.                          |
| [`/connect/record-aggregation/dpe-generation`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/connect-resources-dpe-generation.md) (POST)                                            | Generate a Data Processing Engine (DPE) definition for the record aggregation definitions that you have configured. Run the DPE definition to aggregate records. |

- **[REST Reference](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/rollup-definitions-apis-rest-references.md)**

  You can access Record Rollup Definitions Business APIs by using the REST endpoint that follows similar conventions as Connect REST APIs.
