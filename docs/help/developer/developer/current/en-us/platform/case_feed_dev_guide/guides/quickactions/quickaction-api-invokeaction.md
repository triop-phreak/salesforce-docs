---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b152a7f689a32c5ac91fdc027133857f311aba67b3ded62848d7654e8221fde
title: invokeAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/case_feed_dev_guide/guides/quickactions/quickaction-api-invokeaction.md
canonical_url: https://developer.salesforce.com/docs/platform/case-feed-dev-guide/guide/quickaction-api-invokeaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d65e531ebe7220a05cb87d5776ff58527acbe78e0b53c7bc2df959b749074aa
products:
  - Salesforce Platform
---

# invokeAction

Allows custom components to save or submit the quick action on a record page.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|actionName|string|The name of the quick action that you want to access.|

The actionName parameter starts with the Salesforce object, followed by the quick action name. For example:

```nolang
actionName: "Case.UpdateCase"
```

## Response

Returns a Promise. Success resolves to a response object. The Promise is rejected on error response.

