---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 206323d1d3c496001ab38d5a9b4bfe5f5621ebba9457d29bf470fe6e3e35da07
title: Configurator Options Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/requests/connect-requests-configurator-options-input.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-configurator-options-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06aa36fc8e5aaf43e60224832b4938d29f9b8721ea71d33671a4c3dd0d7e035a
products:
  - Industry Solutions
---

# Configurator Options Input

Input representation of the request to get the product configuration options that’s passed to the configurator.

## JSON Example


```nolang

    "configuratorOptions": 
      {
        "addDefaultConfiguration": true,
        "executeConfigurationRules": true,
        "executePricing": true,
        "qualifyAllProductsInTransaction": true,
        "validateAmendRenewCancel": true,
        "validateProductCatalog": true
    }
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`add​Default​Configuration`|Boolean|Indicates whether to add the default configurations (`true`) or not (`false`).|Optional|60.0|
|`execute​Configuration​Rules`|Boolean|Indicates whether to execute the configuration rules (`true`) or not (`false`).|Optional|60.0|
|`execute​Pricing`|Boolean|Indicates whether to execute pricing (`true`) or not (`false`).|Optional|60.0|
|`pricing​Procedure`|String|Name of the pricing procedure to use during the API calls to Salesforce Pricing Management.|Optional|60.0|
|`qualifyAll​ProductsIn​Transaction`|Boolean|Indicates whether to run the qualification rules on all the products in the context (`true`) or not (`false`).|Optional|60.0|
|`returnProduct​Catalog​Data`|Boolean|Indicates whether to return the product catalog data (`true`) or not (`false`).<br/>Exclude this property or specify the property value as `false` if you’re using the API without the Product Configurator UI.|Optional|60.0|
|`validateAmend​Renew​Cancel`|Boolean|Indicates whether to run the amend, renew, cancel-related validations (`true`) or not (`false`).|Optional|60.0|
|`validate​Product​Catalog`|Boolean|Indicates whether to run the validations against the product catalog (`true`) or not (`false`).|Optional|60.0|

