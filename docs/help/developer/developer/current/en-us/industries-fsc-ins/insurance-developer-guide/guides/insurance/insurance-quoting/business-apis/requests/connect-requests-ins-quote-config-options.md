---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc64399eff7a98c5df6c5da544bcd946195de3410f8d2db4937326d9be10c9a2
title: Insurance Quote Config Options
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/requests/connect-requests-ins-quote-config-options.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-ins-quote-config-options.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: afa6e362f7334f2718b0a6349299feb1b4331c41ee8ab15ca67b6ea4efefe669
products:
  - Insurance
---

# Insurance Quote Config Options

Input representation of insurance quote line item related objects.

## JSON Example


```nolang

  "configOptions": {
    "executePricing": false,
    "validateProductCatalog": false,
    "executeConfigurationRules": false,
    "executeQualificationRules": false
  }
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`executeConfigurationRules`|Boolean|Indicates whether to run product configuration rules as part of insurance quote (`true`) or not (`false`).|Optional|63.0|
|`executePricing`|Boolean|Indicates whether to execute NGP Pricing as part of insurance quote (`true`) or not (`false`).<br/>This parameter is always set to `false` for Group Benefits rating.|Optional|63.0|
|`executeQualificationRules`|Boolean|Indicates whether to execute qualification rules as part of insurance quote (`true`) or not (`false`).|Optional|63.0|
|`validateProductCatalog`|Boolean|Indicates whether to execute product catalog validation as part of insurance quote (`true`) or not (`false`).|Optional|63.0|

