---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99af2d06d95fecd80eb8a92322817b0a7ea6f18ddc5e8a9c75006946fea25cf8
title: Configuration Rule Options Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/requests/connect-requests-config-rule-options-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-config-rule-options-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b026178e139360e89762cfeeb5ce8ebbafc9cbd76259dbe082cf82edec0074c
products:
  - Revenue Cloud
---

# Configuration Rule Options Input

Input representation of the details of the configuration rule options.

## JSON Example


```nolang
{
  "ruleOptions": {
    "isUpdateContextRequired": false
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`isUpdateContextRequired`|Boolean|Indicates whether context update is required with the capability to automatically add or delete a product and its components (`true`) or not (`false`). If Place Sales Transaction API is invoked with configuration enabled, set this property to `false` to avoid any redundant execution of context logic.|Optional|67.0|

