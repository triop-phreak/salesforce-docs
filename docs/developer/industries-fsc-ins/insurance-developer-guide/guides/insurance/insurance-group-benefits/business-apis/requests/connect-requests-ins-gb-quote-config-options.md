---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c3e87ec8890e94c8507ab2ecc1940d63cb5dd71c7d1306d15bf0e3c7c78b1bd
title: Insurance Quote Configuration Options Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-ins-gb-quote-config-options.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-ins-gb-quote-config-options.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 155db8786299d0217876c9fab2614b0d91846bcf08091fc73c12cbaea544a46b
products:
  - Insurance
---

# Insurance Quote Configuration Options Input

Input representation of the details to specify whether configuration and qualification rules run when creating a quote from a contract.

## JSON Example


```nolang
{
  "executeConfigurationRules": true,
  "executeQualificationRules": true
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`executeConfigurationRules`|Boolean|Indicates whether to run configuration rules when creating the quote (`true`) or not (`false`).|Optional|68.0|
|`executeQualificationRules`|Boolean|Indicates whether to run qualification rules when creating the quote (`true`) or not (`false`).|Optional|68.0|

