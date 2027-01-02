---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdf66729fa341965c52e197fb84637392469420f36706620bebc20936861d341
title: Additional Fields Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/requests/connect-requests-product-catalog-additional-fields-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-product-catalog-additional-fields-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fdf59dec8cb935300329ce6e11748afa5b061d847a568c2e6e89b69e62582d6b
products:
  - Revenue Cloud
---

# Additional Fields Input

Input representation of the additional standard or custom fields to be included in the response.

**JSON Example**


```nolang
"additionalFields": {
    "Product2": {
      "fields": [
        "code__c"
      ]
    }
```

This example shows a sample request with attribute definition field details.


```nolang
"additionalFields":{
  "OptOutAssetization":true
  "OptOutDecompositionAction":false
  "OptOutSupplementalAction":false
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`fields`|String[]|List of additional standard or custom fields to be included in the response.|Required|61.0|

