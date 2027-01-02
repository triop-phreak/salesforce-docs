---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c59a5252b640a908c6dae71d8798adf0d3b8c70f2e988c646ecbd8166ebfa380
title: ConnectApi.GroupCensusDeepCloneRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-group-census-deep-clone.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-group-census-deep-clone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 525b0684f5780f191a7d4d0be14de6d1d4dac3dbe792968661f73c8a71094d88
products:
  - Insurance
---

# ConnectApi.GroupCensusDeepCloneRepresentation

Output representation that's returned after a group census deep-clone request is processed. The response includes the asynchronous request ID and any errors that occurred while validating or scheduling the job.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[ConnectApi.ErrorResponseRepresentation](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/connect_error_responses.html)>|List of errors that occurred while validating the request or scheduling the asynchronous deep-clone job. An empty list indicates that the job was scheduled successfully.|68.0|
|`requestId`|String|ID of the asynchronous deep-clone request. Use this ID to track the status and results of the job.|68.0|

