---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef4e5eb06ee39edb74b029c01a7ada11b73c81936ee241552086d318e14d139e
title: Setting Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/requests/connect-requests-setting-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-setting-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cfc30ba0cc5d186b61e20eb3dd3655d0b1b0f435de9ccede4c23966a6d442726
products:
  - Revenue Cloud
---

# Setting Input

Input representation of the details of the index setting.

**JSON Example**


```nolang
    "setting" : {
        "supportedLanguages" : ["en_US","ja","es","nl_NL"],
        "defaultLanguage" : "en_US"
   }
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`default​Language`|String|Default language for the API.|Required|63.0|
|`supported​Languages`|String[]|List of supported language locales for indexing.|Required|63.0|

