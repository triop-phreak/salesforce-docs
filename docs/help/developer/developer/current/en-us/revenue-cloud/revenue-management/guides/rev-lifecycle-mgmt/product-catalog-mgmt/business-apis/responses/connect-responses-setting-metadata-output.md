---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed3a86d1cbdc75c6b1f64ad8e21cd956af51b123d4737e6d9fe69b584cf804a0
title: Setting Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-setting-metadata-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-setting-metadata-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d65d76ca927562872cd543dbc162c1b4e8b8f01244739c2a7d4c399cefc6ffdc
products:
  - Revenue Cloud
---

# Setting Metadata

Output representation of the metadata associated with a setting.

## JSON Example


```nolang

  "metadata": {
    "activeLanguages": [
      "en_US"
    ]
  }
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`active​Languages`|String[]|List of active languages in an org.|Small, 63.0|63.0|

