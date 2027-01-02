---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8141ffb4d3474bf7b8d67eeed8b5aff792201b8dcd239a056dad8e8013f8210f
title: ConnectApi.InsuranceGroupEndorsementRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-group-endorsement.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-group-endorsement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08905791bad7c8a717acccabb97b1b09272faf76915ec1e85a2981400415d344
products:
  - Insurance
---

# ConnectApi.InsuranceGroupEndorsementRepresentation

Output representation that's returned after a request to apply mid-term contract adjustments to member policies is accepted. The response includes the asynchronous request ID and any errors that occurred while validating or scheduling the job.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[ConnectApi.ErrorResponseRepresentation](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/connect_error_responses.html)>|List of errors with a message and an error code that occurred while validating the request or scheduling the asynchronous job. An empty list indicates that the job was scheduled successfully.|68.0|
|`requestId`|String|ID of the asynchronous job request that updates member policies. Use this ID to track the status of the job.|68.0|

