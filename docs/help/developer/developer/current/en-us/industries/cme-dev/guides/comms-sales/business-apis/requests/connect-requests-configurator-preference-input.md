---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 541d15eac9d72672b0c3811629b50cf4122d549ad2a2e3a0bf6976c33f063c8a
title: Configurator Preference Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/requests/connect-requests-configurator-preference-input.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-configurator-preference-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d3c253e48dd3c2d8208fc646cd50dcb9f796ecdfe645be7448e1ecef0031484
products:
  - Industry Solutions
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
|`configuration​Method`|String|Configuration method for the place sales transaction request. Valid values are:<ul><li>`Force`—Specifies to enforce the predefined configuration process during the sales transaction process.</li><li>`Skip`—Specifies to skip the configuration process during the quote creation process.</li><li>`System`—Specifies the system to determine whether the configuration process is required.</li></ul><br/>The default value is `Skip`.|Optional|63.0|
|`configuration​Options`|[Configuration Options Input](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-configuration-options-input.md)|Configuration options during the ingestion process.|Optional|63.0|

