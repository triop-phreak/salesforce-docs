---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf00eb077c2dcd8778834f1e919a04501e7fa07ae405f2973e334b19a6b86240
title: ConnectApi.InsuranceGenerateRefreshCensusMembersRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-generate-refresh-census-members.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-generate-refresh-census-members.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2bd3e93490043538b128e559e68c08f786ef8288ad0c80a6c5815fbfff81cb90
products:
  - Insurance
---

# ConnectApi.InsuranceGenerateRefreshCensusMembersRep

Output representation that's returned when you generate or update group census members from policy information on a group benefits contract.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsuranceErrorRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-error.md)>|List of errors encountered during the generate or update census members operation. Shows `null` when the request succeeds.|68.0|
|`groupCensusId`|String|ID of the group census whose member details are generated or updated.|68.0|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|68.0|

