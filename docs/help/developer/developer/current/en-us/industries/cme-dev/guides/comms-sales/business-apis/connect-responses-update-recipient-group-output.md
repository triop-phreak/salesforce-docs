---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b446a0bf83fe79d204a0d0296aefca5d16032a1617da3444319e7ee963c09bc
title: Updating Recipient Group Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/connect-responses-update-recipient-group-output.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-update-recipient-group-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d993d87b43902a6e72de3f6bd8bff2189a917c7d8d53bf884cfc3367e6999af7
products:
  - Industry Solutions
---

# Updating Recipient Group Output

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
|`errorsList`|List [Updating Recipient Group Error Output](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-update-recipient-group-error-output.md)|A list of errors, including detailed information about each one.|Small, 64.0|64.0|

