---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d623c1103320dd0067d2ffa5142cae1637978097e979004832d7d14bc379fbe
title: ConnectApi.PolicyAsyncRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/output-classes/apex-connectapi-multi-root-renew-policy-async-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-multi-root-renew-policy-async-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbeccaf63bfc784591f19c1b0f9d7010c9dfa1612556022f7a32b7a10f6c8f6d
products:
  - Insurance
---

# ConnectApi.PolicyAsyncRepresentation

Output representation for multi-root policy renewal asynchronous operations.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`error`|[`ConnectApi.ErrorOutput​Representation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-error-output.md)|List of errors that occurred during the processing of the API request.|66.0|
|`jobIdentifier`|String|ID of the asynchronous job that's generated to process the multi-root policy.|66.0|

