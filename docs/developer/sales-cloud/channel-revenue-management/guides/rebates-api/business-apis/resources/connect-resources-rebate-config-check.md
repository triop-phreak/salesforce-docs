---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 425af920a7c130965aa57d3a952f837f2f764460f851cd59fece8647eb006098
title: Program Rebate Type Validation (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/business-apis/resources/connect-resources-rebate-config-check.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/connect-resources-rebate-config-check.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e82255f304ed42b83f09bebf9b393484fa972f502860220f8fea3c0ef8cff132
products:
  - Sales Cloud
---

# Program Rebate Type Validation (POST)

Validates the setup, configuration, and applicable rules of a specific program rebate type.

## Resource

```nolang
/connect/rebates/rebate-configuration-check
```

## Resource Example

```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v65.0/connect/rebates/rebate-configuration-check
```

## Available Version

65.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example

```nolang
{
  "programRebateTypeId": "0hvLT0000000GCtYAM"
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`programRebateTypeId`|String|The ID of the program rebate type for which the setup issue is to be validated.|Required.|65.0|

## Response Body for POST

[Program Rebate Type Validation Response](https://developer.salesforce.com/docs/sales/channel-revenue-management/responses/connect-responses-program-rebate-type-validation-response.md)

