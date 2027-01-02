---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6fe96be49d03a53710578d14dfbadab465c9023d1639b87865bc10e250b79061
title: ConnectApi.InsuranceUpdateMemberPlansOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-update-member-plans.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-update-member-plans.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf40b2fe78c32ca957e8419562bd0a6c4878a5ef85502fdf87a3a586a513971a
products:
  - Insurance
---

# ConnectApi.InsuranceUpdateMemberPlansOutputRepresentation

Output representation for the member plan update process.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsuranceErrorRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-error.md)>|List of errors that occurred during the update.|65.0|
|`failedPlans`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<String>|List of plan IDs that failed to be added or deleted.|65.0|
|`isSuccess`|Boolean|Indicates whether the overall operation is successful (`true`) or not (`false`).|65.0|
|`memberId`|String|ID of the group census member.|65.0|
|`updatedMemberPlans`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<String>|List of IDs for the member plan records that are successfully updated.|65.0|

