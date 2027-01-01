---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0841528927a919e0c5d52123a3e68fe385d0f6e244c8c34dbe432cb7e67fbc19
title: Data Space References in Standard Consumption Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_usage_data_space_attribution.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_data_space_attribution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcdc7e2a4eee8af9659e8ab382e19917a5d3e61dc5b8bc0e6690ffde82a4ef06
description: Filter and group reports about your Data 360 consumption usage by data space.
products:
  - Data 360
release: "264"
---
# Data Space References in Standard Consumption Tags

Filter and group reports about your Data 360 consumption usage by data space.

The data space name is captured in the Data Space API field in the TenantUsageAttrDetail data lake object (DLO). To use it, build a Data 360 report that breaks down consumption by data space by joining the TenantEnrichedUsageEvent and TenantUsageAttrDetail DLOs on Tenant Billing Usage Event Id.

You don’t consume credits when querying or reporting on these DLOs. You can build reports in other ways, such as by reporting on the Consumption Insights Extended data model object (DMO) or creating a Tableau Next Viz. Some reporting methods can consume credits.

Data space attribution is only available for usage types related to data space aware features. On the Data 360 Data Services consumption card, these usage types can be grouped and filtered by data space. Data 360 Prep, which combines batch Data Transform and batch Calculated Insight usage, is covered as a whole, so you can filter and group all of its usage by data space.

- Data Queries
- Unstructured Data Processed
- Data Transforms on data model objects (Data 360 Prep)
- Batch Profile Unification
- Segments Processed
- Calculated Insights (Data 360 Prep)
- Batch Activations
- Activate DMO - Streaming
- Streaming Actions
- Sub-second Real-Time Events

#### See Also

- [_Salesforce Help_: Example: Create a Report on Usage by Data Space Using Our DLOs](https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_report_dcr_dataspace_join.htm&language=en_US)