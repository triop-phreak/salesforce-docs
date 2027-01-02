---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5617bcde2d00873da0f7a8ddea1e8a87294a1c2d4c7cf808d55cd6cc85cf4892
title: Setting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-setting-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-setting-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07843b3b899aa6388ab3ce2eb16e75e1603ec367fce24fbc6ff952dad93b7efe
products:
  - Revenue Cloud
---

# Setting

Output representation of the setting that’s used in indexing.

## JSON Example


```nolang

  "setting": {
    "defaultLanguage": "en_US",
    "id": "1JySG0000000GUb0AM",
    "supportedLanguages": ["en_US","ja","es","nl_NL"]
  }
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`default​Language`|String|Default language for the API.|Small, 63.0|63.0|
|`id`|String|ID of the setting.|Small, 63.0|63.0|
|`supported​Languages`|String[]|List of supported language locales for indexing.|Small, 63.0|63.0|

