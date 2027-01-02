---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16c7a8dc1b20981cead71b9f1aa90daa517ee6abbcb90104eb5393aa0b402ac6
title: Updating Recipient Group Error Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/connect-responses-update-recipient-group-error-output.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-update-recipient-group-error-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5fe7bc3160a4aba5d015502c76e10d5c10e2765029df1cd6bdd4042462592f5
products:
  - Industry Solutions
---

# Updating Recipient Group Error Output

Output representation detailing the reasons why the recipient group was not updated.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`statusCode`|String|An internal status code to indicate whether a synchronous operation wasn't executed.|Small, 64.0|64.0|
|`errorMessage`|String|The reason why recipient ID wasn't updated.|Small, 64.0|64.0|
|`recipientFields`|String|A list of fields that caused the error.|Small, 64.0|64.0|

