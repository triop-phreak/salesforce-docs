---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 198de1eeb66438ff6ae7c469f18556846bd18e15fa3ac47d44ec3c0631db7117
title: Create Financial Records Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/fsc-actions-create-financial-record.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-actions-create-financial-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7900e098279be31dc8f2d00c2adc1b0551e8e7ab49fc70a1277b08478b85e74
products:
  - Financial Services
---

# Create Financial Records Actions

Creates person accounts, contacts, financial accounts, properties, assets, and liabilities from a residential loan application.

This object is available in API version 49.0 and later for users with a Financial Services Cloud license.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/createFinancialRecords`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: GET, HEAD, POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`recordId`|ID|ID of the residential loan application.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`status`|string|Whether the creation process succeeded, partially succeeded, or failed.|
|`customerPropertiesIdList`|string|List of IDs created for CustomerProperty records.|
|`assetsAndLiabilitiesIdList`|string|List of IDs created for AssetsAndLiabilities records.|
|`financialAccountsIdList`|string|List of IDs created for FinancialAccount records.|
|`personAccountsIdList`|string|List of IDs created for PersonAccount records.|
|`errors`|string|List of errors that occurred during the creation process.|

## Example

JSON Request Body


```nolang
{
  "recordId" : "0cdB0000000CbVGIA0"
}
```

JSON Response Body


```nolang
{
    "customerPropertiesIdList" : [ "0b8B0000000GnjdIAC" ],
    "assetsAndLiabilitiesIdList" : [ "a03B000000735LrIAI", "a03B000000735LsIAI", "a03B000000735LtIAI" ],
    "personAccountsIdList" : [ "001B000001K8Zx5IAF" ],
    "errors" : [ ],
    "status" : "SUCCESS",
    "financialAccountsIdList" : [ "a0EB000000227WoMAI", "a0EB000000227WpMAI", "a0EB000000227WqMAI" ]
  }
```

