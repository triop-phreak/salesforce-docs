---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05e4a4ed3ff13e260827f7a6a04dd4bbc2b10061ee00894da8e603f108773487
title: Splitting Group Error Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/connect-responses-splitting-group-error-output.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-splitting-group-error-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9abe8c11a2e3687af9496e07ab74c7398ed830f44d9c9388eb2a95e47389c73a
products:
  - Industry Solutions
---

# Splitting Group Error Output

Output representation detailing the reasons why the recipient group was not updated.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`statusCode`|String|An internal status code to indicate whether a synchronous operation wasn't executed.|Small, 64.0|64.0|
|`errorMessage`|String|The reason why recipient ID wasn't updated.|Small, 64.0|64.0|
|`recordId`|String|The ID of the record due to which the API request failed.|Small, 64.0|64.0|

