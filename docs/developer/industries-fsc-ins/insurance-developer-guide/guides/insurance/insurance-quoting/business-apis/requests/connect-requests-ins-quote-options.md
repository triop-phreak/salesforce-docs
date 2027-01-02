---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b50a9fbf944984732fcd3ef28f3cdc4c35c410fa2bfd4c4ac4d71b522a31d4a
title: Insurance Quote Options
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/requests/connect-requests-ins-quote-options.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-ins-quote-options.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 282c6626ae39ee6b640402e6d3453ee521c538338eb22af74748246d776fd3c7
products:
  - Insurance
---

# Insurance Quote Options

Input representation of insurance quote options.

## JSON Example


```nolang
options: {
    "saveQuote": true,
    "productSellingModel": "One Time"
  }
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`productSellingModel`|String|Determines the pricebookId for the products.|Required|63.0|
|`saveQuote`|Boolean|Indicates whether to save insurance quote or only generate context.|Required|63.0|

