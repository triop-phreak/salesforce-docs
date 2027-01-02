---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e513e90c92ee511868324f9d9b15d325d722fff64a45ef003c695a8325f600a1
title: ConnectApi.InsuranceRefreshCensusRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-refresh-census.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-refresh-census.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efc95c0a929c698b2b78bf6b146e4c337e4aec09dbbda829e47ff4e7356d9aef
products:
  - Insurance
---

# ConnectApi.InsuranceRefreshCensusRepresentation

Output representation that's returned when you start updating a group census from policy enrollments and endorsements on a group benefits contract.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsuranceErrorRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-error.md)>|List of errors that occurred while refreshing the group census. Shows `null` when the request succeeds.|68.0|
|`groupCensusId`|String|ID of the group census record that's updated.|68.0|
|`isSuccess`|Boolean|Indicates whether the API operation started successfully (`true`) or not (`false`).|68.0|
|`message`|String|Message describing the result of the asynchronous census refresh process.|68.0|
|`requestId`|String|ID of the asynchronous request that updates the group census for the specified group benefits contract. Use this ID to track the job or to retry a failed run.|68.0|

