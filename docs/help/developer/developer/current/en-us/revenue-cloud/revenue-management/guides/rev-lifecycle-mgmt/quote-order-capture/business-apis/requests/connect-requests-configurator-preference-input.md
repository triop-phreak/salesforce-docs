---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bee9f05bde84fb47f324ec0d3b141f5f2cdc8d3a07ccf4ed59601e7803f95e13
title: Configurator Preference Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/requests/connect-requests-configurator-preference-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-configurator-preference-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad9c5666bfccc411ea58bdfa836c53d6749dd5ece223728a7ca3545cf000da2a
products:
  - Revenue Cloud
---

# Configurator Preference Input

Input representation of the configuration preference for the place sales transaction request.

## JSON Example


```nolang
{
  "configurationPref": {
    "configurationMethod": "Skip",
    "configurationOptions": {
      "validateProductCatalog": true,
      "validateAmendRenewCancel": true,
      "executeConfigurationRules": true,
      "addDefaultConfiguration": true
    }
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`configuration​Method`|String|Configuration method for the place sales transaction request. Valid values are `Force`—Specifies to enforce the predefined configuration process during the sales transaction process, `Skip`—Specifies to skip the configuration process during the quote creation process, or `System`—Specifies the system to determine whether the configuration process is required. The default value is `Skip`.|Optional|63.0|
|`configuration​Options`|[Configuration Options Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-configuration-options-input.md)|Configuration options during the ingestion process.|Optional|63.0|

