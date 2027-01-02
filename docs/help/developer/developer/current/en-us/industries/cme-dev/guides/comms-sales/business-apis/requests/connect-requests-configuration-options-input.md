---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53390e087d5ac5ae2033f93d87443bca56cba63f8d8b1d5b3fa0ff702425970e
title: Configuration Options Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/requests/connect-requests-configuration-options-input.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-configuration-options-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6f5318126275c7f685f9a7285ec647ce92f8c61b338ade30f327f68f3697775
products:
  - Industry Solutions
---

# Configuration Options Input

Input representation for the configuration options.

## JSON Example


```nolang
{
  "configurationOptions": {
    "validateProductCatalog": true,
    "validateAmendRenewCancel": true,
    "executeConfigurationRules": true,
    "addDefaultConfiguration": true
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`addDefault​Configuration`|Boolean|Indicates whether to automatically add default configurations to the order (`true`) or not (`false`).|Optional|60.0|
|`execute​Configuration​Rules`|Boolean|Indicates whether the order must adhere to configuration rules during processing (`true`) or bypass them (`false`).|Optional|60.0|
|`validate​Amend​Renew​Cancel`|Boolean|Indicates whether to run validations related to amend, renew, or cancel processes (`true`) or not (`false`).|Optional|60.0|
|`validate​Product​Catalog`|Boolean|Indicates whether the order must be validated against the product catalog (`true`) or not (`false`).|Optional|60.0|

