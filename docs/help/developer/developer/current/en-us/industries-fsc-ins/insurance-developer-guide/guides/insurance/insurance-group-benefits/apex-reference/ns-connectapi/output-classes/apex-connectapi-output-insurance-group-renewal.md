---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: def18de51d45b763b916cddd1429c1884257ae723fd0a7692e56a62e793bf096
title: ConnectApi.InsuranceGroupRenewalRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-group-renewal.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-group-renewal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cfe4c7cbe3640f5740f04d7e5026603e0ffd4ace6ff2e613d1ffee89544545ef
products:
  - Insurance
---

# ConnectApi.InsuranceGroupRenewalRepresentation

Output representation that's returned after a request to renew member policies is accepted. The response includes the asynchronous request ID and any errors that occurred while validating or scheduling the job.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[ConnectApi.ErrorResponseRepresentation](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/connect_error_responses.html)>|List of errors that occurred while validating the request or scheduling the asynchronous renewal job. An empty list indicates that the job was scheduled successfully.|68.0|
|`requestId`|String|ID of the asynchronous bulk request to renew member policies of a group census. Use this ID to track the status of the job.|68.0|

