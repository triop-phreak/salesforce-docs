---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d51f237f25cce00a9b2d9a6312cd197965a803cc2e063ee7ca6528f1096a6fd
title: selectAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/case_feed_dev_guide/guides/quickactions/quickaction-api-selectaction.md
canonical_url: https://developer.salesforce.com/docs/platform/case-feed-dev-guide/guide/quickaction-api-selectaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 143a1a0dfa198fa06157e10355a3e64455a016cff92751a94a66e3568717f34e
products:
  - Salesforce Platform
---

# selectAction

Allows custom components to select and focus on a quick action on a record page.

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

```nolang
success: boolean,
unavailableAction: boolean,
targetableFields: [{
    fieldName: "Status",
    type: "PickList"
}],
actionName: string,
errors: []
```

