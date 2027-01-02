---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca81a884f95bb5304c347de8609b88367919d9a58ef1b232ed4b0255fccd7f8e
title: getResult()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-batch-result-get-result.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-batch-result-get-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28931c3aa5400bd5f5178d7e35ec9db00d21ef3c73ac89e22061ddd2eb8c7d4e
products:
  - Salesforce Platform
---

# getResult()

Returns an object that contains the results of the batch operation. The object is typed according to the batch method. For example, if you call `getMembershipBatch()`, a successful call to BatchResult `getResult()` returns a `ConnectApi.GroupMembership` object.

## Signature

`public Object getResult()`



## Return Value

Type: Object

