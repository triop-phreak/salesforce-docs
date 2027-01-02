---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8f866834d0dc110d9ddc7cbf0955964a6785971539b04613f4912c7711f2e95
title: getSelectedActions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/case_feed_dev_guide/guides/quickactions/quickaction-api-getselectedactions.md
canonical_url: https://developer.salesforce.com/docs/platform/case-feed-dev-guide/guide/quickaction-api-getselectedactions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 007a4270d19ed7f090755c3f734e57e5068d2557f58b40b225e79de0f00674fd
products:
  - Salesforce Platform
---

# getSelectedActions

Allows custom components to access selected quick actions on a record page.

## Arguments

None.

## Response

Returns a Promise. Success resolves to a response object. The Promise is rejected on error response.

```nolang
success: boolean,
actions: [ { 
    actionName: "UpdateCase",
    recordId: "recordId",
    type: "QuickAction"
} ],
errors: []
```

