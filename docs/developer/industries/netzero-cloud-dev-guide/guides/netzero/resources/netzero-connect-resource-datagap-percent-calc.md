---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 885e5c3704378e599e1a00eb19e2fd830a7cce1363e7c9eca89e9a219f5969d6
title: Data Gap Percentage Calculation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/resources/netzero-connect-resource-datagap-percent-calc.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-connect-resource-datagap-percent-calc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03108669d9233e8758680893bcc14b7c019a6d5ba55431bd6ddbe52fbdb658ca
products:
  - Net Zero
---

# Data Gap Percentage Calculation

Calculate a record whenever you update data, such as emission factors.

## Special Access Rules

Manage Data Gaps setting should be enabled in the Salesforce Organization.

## Resource

`/services/data/vXX.X/connect/sustainability/dgf/compute-datagap/sObjectParam/S_OBJECT_PARAM`

-   `S_OBJECT_PARAM`: The `sObjectParam` is a path parameter representing the name of the sObject (Salesforce Object) such as `StnryAssetEnvrSrc`

## Resource Example

`https://yourInstance.salesforce.com/services/data/vXX.X/connect/sustainability/dgf/compute-datagap/sObjectParam/S_OBJECT_PARAM`

## Available Version

64.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example


```nolang
{
  "type": "string",
  "usageType": "string"
}

```

### Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`type`|String|Specifies the reason for data gap percentage computation such as FuelConsumption.|Required|64.0|
|`usageType`|String|Specifies the usage category or purpose for the data such as ESG (Environmental, Social, and Governance).|Required|64.0|

## Response Body for POST

[Data Gap Percentage Calculation Output](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/responses/netzero-connect-response-datagap-percent-calc.md)

