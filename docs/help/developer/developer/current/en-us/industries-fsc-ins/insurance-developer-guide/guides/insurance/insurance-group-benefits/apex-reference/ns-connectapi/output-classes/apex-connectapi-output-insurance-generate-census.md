---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 777a3420e63479bef508feb4265522cc373d126c15d5ceed858a79fe4f47bb15
title: ConnectApi.InsuranceGenerateCensusRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-generate-census.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-generate-census.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61d16388855548c64466d62f700e222cbf42360087640aaf26e6cca3afa70204
products:
  - Insurance
---

# ConnectApi.InsuranceGenerateCensusRepresentation

Output representation that's returned when you start generating a group census from the policies on a group benefits contract.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsuranceErrorRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-error.md)>|List of errors that occurred while generating the group census. Shows `null` when the request succeeds.|67.0|
|`groupCensusId`|String|ID of the group census record that's created from the contract policies.|67.0|
|`isSuccess`|Boolean|Indicates whether the group census is created successfully (`true`) or not (`false`).|68.0|
|`message`|String|Message describing the result of the asynchronous census generation process.|68.0|
|`requestId`|String|ID of the asynchronous request that generates the group census for the specified group benefits contract. Use this ID to track the job or to retry a failed run.|67.0|

