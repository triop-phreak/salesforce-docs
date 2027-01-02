---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04bee69486d5f7ea123ff891e6a76f9932797b05c02dcdaef964d12e6897d731
title: Index Setting Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/requests/connect-requests-index-setting-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-index-setting-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbbb4bae3de6c6061891006fcdd49c61690767fd583b99f07d1963e933e820a6
products:
  - Revenue Cloud
---

# Index Setting Input

Input representation of the index setting.

**JSON Example**


```nolang
{
    "setting" : {
        "supportedLanguages" : ["en_US","ja","es","nl_NL"],
        "defaultLanguage" : "en_US",
        "productsGrouping": "GROUPING_VARIATION"
   }
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`setting`|[Setting Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-setting-input.md)[]|Object containing the setting-related details.|Required|63.0|

