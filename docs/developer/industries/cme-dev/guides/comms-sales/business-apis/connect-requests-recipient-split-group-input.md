---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f88550ee744ba9c279783afa76d8ee6e709f4a3a9058689349919a44f3277e3
title: Split Recipient Group Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/connect-requests-recipient-split-group-input.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-recipient-split-group-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1805a443ea54e9db7527484f56386b85ff87988a5684bb0a4ee63ac172c29a75
products:
  - Industry Solutions
---

# Split Recipient Group Input

Input representation of the quote line item to split them from a recipient group.

## JSON Example


```nolang

{
  "additionalParameters": {
       "key1": "value1"
  }
}
```

## Properties

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`additionalParameters`|Map\<String, String>|Field to accept any additional parameters|Optional|64.0|

