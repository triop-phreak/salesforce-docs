---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3dfd0d91dad1e959a6801ec4bff42cd360399970ec5fec81dbb11953b754ca56
title: ConnectApi.InsuranceGenerateCensusInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-generate-census.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-generate-census.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 281b1bf7a9848e76d3afde4b27f9203fc5993ba62c502592f6b75d8cdca849c7
products:
  - Insurance
---

# ConnectApi.InsuranceGenerateCensusInputRepresentation

Input representation of the census name and type, optional policy date, filters, and generation options used to create a group census from the policies on a contract.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`censusName`|String|Name of the group census to create.|Optional|67.0|
|`censusType`|String|Type of group census to generate, such as Enrollment or Quote.|Required|67.0|
|`filter`|[`ConnectApi.InsuranceCensusFilterInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-census-filter.md)|Filter criteria that indicate which policy records to include when generating the group census. You can filter by root contract group plan IDs, Person Accounts, and Contacts.|Optional|67.0|
|`policyEffectiveDate`|String|Date used to determine the policy version for generating the group census, in ISO 8601 `yyyy-MM-dd` format. The specified date must fall between the policy version's `effectiveFromDate` and `effectiveToDate`.|Optional|67.0|
|`requestId`|String|ID of the asynchronous request from a previous run. Use this value to regenerate a group census that failed in the previous run.|Required when you regenerate a group census that failed in the previous run.|67.0|
|`shouldGenerateCsv`|Boolean|Indicates whether to create a CSV file with all the census details (`true`) or not (`false`).|Optional|67.0|
|`shouldIncludeMemberPlans`|Boolean|Indicates whether to include insurance plan details for each member in the generated group census (`true`) or not (`false`).|Optional|68.0|

