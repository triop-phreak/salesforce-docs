---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f92c709d09e07fc77a1e1dbfaca834d95ac86d3089e5f6a874030d32785d1d4f
title: Query Data in Data 360
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-query-api-reference/dc-rest-api-overview.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/dc-rest-api-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f4052587dea523ffb72a5a524f3c416456efe18c8fdb639c023caae0bcbadb2
products:
  - Data 360
---
# Query Data in Data 360

**note:** As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

Learn how to programmatically query your data in Data 360 using various REST APIs.

| User Permissions Sets Needed |                               |
| :--------------------------- | :---------------------------- |
| To query Data 360 Objects    | Data Cloud Activation Manager |

To query a Data 360 object, you must have dataspace access to that object. For more information about data space aware objects, see [Data Space Aware Objects and Features](https://help.salesforce.com/s/articleView?id=data.c360_a_data_space_aware_features.htm&type=5).

## Getting Started

1. [**Get Started with Querying Data Cloud Data**](https://developer.salesforce.com/docs/data/data-cloud-query-guide/guides/query-guide-get-started.md)

   - Learn about apps, APIs, libraries, and SQL for querying data
   - Understand the basics of data extraction

2. **_Salesforce Help_: API Guidelines and Limits**

   - [Customer Data Platform Limits and Guidelines](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines_cdp.htm&type=5&language=en_US)

   - [Data 360 Limits and Guidelines](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm&type=5&language=en_US)

3. [**Query Services Status Codes**](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-queryservices-statuscodes.md)
   - Reference status codes for Query API
   - Troubleshoot common issues

## Available APIs

- [**Query API**](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/query-services/c360a-api-queryservices-overview.md)

  - Supports Data 360 SQL
  - Available through the Data 360 Connect REST API and Apex
  - Optimized for all Data 360 use cases
  - Supports data streams, profile, engagement, and unified data model objects

- [**Profile API**](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/profile/c360a-api-profile-call-overview.md)

  - Search customer profile information
  - Access profile data model objects

- [**Metadata API**](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/metadata/c360a-api-metadata-api.md)

  - Retrieve metadata about all entities
  - Access information about calculated insights, engagement, profile, and other entities
  - View relationships between objects and key qualifier fields

- [**Calculated Insights API**](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/calculated-insights/c360a-api-ci-call-overview.md)

  - Query Calculated Insights with SQL dimensions and measures
  - Extract insights from your data

- [**Universal ID Lookup**](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/universal-id-lookup/c360a-api-universal-id-lookup.md)

  - Retrieve all individual records associated with a unified record
  - Query across different data sources

- [**Data Graph API**](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/data-graph/c360a-api-data-graphs-overview.md)
  - Retrieve data about the connections between objects in a data graph
  - Understand data graph concepts and usage
