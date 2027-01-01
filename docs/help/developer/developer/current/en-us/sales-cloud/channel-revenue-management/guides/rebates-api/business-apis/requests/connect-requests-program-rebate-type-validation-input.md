---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eba065fddab65c1c6a4916824edd48f7bd9c21c6f6d0b2c1f3de99931ea4f999
title: Program Rebate Type Validation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/business-apis/requests/connect-requests-program-rebate-type-validation-input.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/connect-requests-program-rebate-type-validation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 661e6359fda5c70b509bc43c8285bca687acfff2a452f682dec1c78bfa2015c4
products:
  - Sales Cloud
---

# Program Rebate Type Validation Input

Contains the parameters to initiate the validation of a program rebate type's setup and configuration.

## JSON Example

```nolang
{
  "programRebateTypeId": "0hvLT0000000GCtYAM"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`programRebateTypeId`|String|The ID of the program rebate type for which the setup issue is to be validated.|Required.|65.0|

