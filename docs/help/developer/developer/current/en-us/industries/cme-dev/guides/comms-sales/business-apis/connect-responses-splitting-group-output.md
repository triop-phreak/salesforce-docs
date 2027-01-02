---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e080a0ef2e52342d9b775365e29cb7ceed2d7b0cb44afbe347615960e42aa945
title: Splitting Group Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/connect-responses-splitting-group-output.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-splitting-group-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8d17218a7821c8a761e8fd5c1ee8be551ff9390003e0783c52861b0d6763f5f
products:
  - Industry Solutions
---

# Splitting Group Output

Output representation of synchronous operation that’s executed to add or remove recipients to a recipient group.

## JSON Example


```nolang

{
  "isSuccessful": true,
  "statusMessage": "<A success message>",
  "errorsList": []
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`isSuccessful`|Boolean|Indicates whether the request was successfully completed (`true`) or not (`false`).|Small, 64.0|64.0|
|`statusMessage`|String|The status of the synchronous operation.|Small, 64.0|64.0|
|`errorsList`|List [Splitting Group Error Output](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-splitting-group-error-output.md)|A list of errors, including detailed information about each one.|Small, 64.0|64.0|

