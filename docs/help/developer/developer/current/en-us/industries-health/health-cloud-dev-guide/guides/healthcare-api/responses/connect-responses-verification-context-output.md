---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac44d7aef284ee1b4bd3fa803798c67a9430358f831ef455b9fca821ac928364
title: Verification Context Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-verification-context-output.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-verification-context-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b52a6e7685fb7de1caf3cbb8c9c9425b8ee004b7c687e3b33fe46a5c0e24389
products:
  - Health
---

# Verification Context Output

Represents the Verification Context resource output.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`isSuccess`|Boolean|Indicates whether the request is successful (`true`) or not (`false`).|Small, 54.0|54.0|
|`message`|String|The request response message.|Small, 54.0|54.0|
|`processDefinition`|[Process Definition Output](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-process-definition-output.md)|Represents the definition of the identity verification process.|Small, 54.0|54.0|
|`selectedSearchResult`|[Selected Search Result Output](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-selected-search-result-output.md)|Represents the selected object and fields in the search result.|Small, 54.0|54.0|
|`verifiedResult`|[Verified Result Output](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-verified-result-output.md)|Represents the verified result.<br/>Reserved for future use.|Small, 54.0|54.0|

