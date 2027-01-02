---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6cae4e9473646391232fbca7f4ad6915e9e868e28a8e36f76e4ad32e99c60fe
title: ConnectApi.InsuranceGenerateRefreshCensusMembersInputRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-generate-refresh-census-members.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-generate-refresh-census-members.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1629b40c2c3ff9a1e0a453da80d85523e727f341b296db7edf8aae390313c113
products:
  - Insurance
---

# ConnectApi.InsuranceGenerateRefreshCensusMembersInputRep

Input representation of the census details, member identifiers, optional policy date, and additional fields used to generate or update group census members from policy information on a contract.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalFields`|[`ConnectApi.InsuranceGenerateRefreshCensusMembers​AdditionalFieldsRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-generate-refresh-census-members-additional-fi.md)|Additional field values to apply to each group census member during the upsert operation. Use this parameter to set nonstandard fields, such as extended or custom fields.|Optional|68.0|
|`censusName`|String|Name for the group census record.|Optional|68.0|
|`censusType`|String|Type of census, for example Enrollment or Quote.|Optional|68.0|
|`contactIds`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<String>|Contact IDs used to extract member information. If you specify contact IDs, you must also specify a policy ID to correctly identify the associated members.|Optional|68.0|
|`groupCensusId`|String|ID of the group census. Required when you update existing group census member details.|Required when you update existing group census member details.|68.0|
|`personAccountIds`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<String>|IDs of the Person Accounts used to identify the members to include when processing the group census. Member information is extracted from the specified accounts.|Optional|68.0|
|`policyEffectiveDate`|String|Date used to determine the policy version for generating or updating group census member details, in ISO 8601 `yyyy-MM-dd` format. The specified date must fall between the policy version's `effectiveFromDate` and `effectiveToDate`.|Optional|68.0|
|`policyIds`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<String>|Policy IDs from which member information is retrieved for the specified contacts or accounts.|Optional|68.0|
|`shouldGenerateCsv`|Boolean|Indicates whether to create a CSV file with all the census data (`true`) or not (`false`).|Optional|68.0|
|`shouldIncludeMemberPlans`|Boolean|Indicates whether to include plan details for the members in the processed group census (`true`) or not (`false`). If set to `true`, the group census includes insurance plan details for each member.|Optional|68.0|

