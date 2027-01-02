---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5345d522f0c3a736dc13a12ed859dc13598623192647ee4044120a3d3c7ef15b
title: Index Setting (GET, PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/resources/connect-resources-get-index-settings.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-get-index-settings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3ab308e486b776f985554267bee4985af121d2076cc653e338c6942f9b7c536
products:
  - Revenue Cloud
---

# Index Setting (GET, PATCH)

Fetch and update settings related to indexing and search.

**Resource**


```nolang
/connect/pcm/index/setting
```

**Resource Example**


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/pcm/index/setting
```

**Available Version:** 63.0

**HTTP Methods:** GET, PATCH

**Response Body for GET:** [Index Setting Results](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-index-setting-output.md)

**Request Body for PATCH**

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
|`setting`|[Setting Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-setting-input.md)[]|Object containing the setting-related details.|Required|63.0|

**Request Parameters for PATCH**

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`settingId`|String|ID of the setting to update the details for.|Required|63.0|

**Response Body for PATCH:** [Index Setting Update](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-index-setting-patch-output.md)

