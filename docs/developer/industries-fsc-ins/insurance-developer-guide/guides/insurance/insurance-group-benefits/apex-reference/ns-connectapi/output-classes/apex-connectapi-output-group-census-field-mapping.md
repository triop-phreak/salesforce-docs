---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cfbf60664e2ece87302b635e17ea2ed0cd843fc2f9a139d34840dd9631ebdbf7
title: ConnectApi.GroupCensusFieldMappingRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-group-census-field-mapping.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-group-census-field-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86654560eea0b0318d9362b7a8f03a5270e52b9cdc19dd90928a2cf0ce662d9c
products:
  - Insurance
---

# ConnectApi.GroupCensusFieldMappingRepresentation

Output representation that's returned after a group census field-mapping request is accepted. The response includes the asynchronous request ID and any errors that occurred while validating or scheduling the job.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[ConnectApi.ErrorResponseRepresentation](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/connect_error_responses.html)>|List of errors that occurred while validating the request or scheduling the asynchronous field-mapping job. An empty list indicates that the job was scheduled successfully.|68.0|
|`requestId`|String|ID of the asynchronous bulk request. Use this ID to track the status and results of the field-mapping job.|68.0|

