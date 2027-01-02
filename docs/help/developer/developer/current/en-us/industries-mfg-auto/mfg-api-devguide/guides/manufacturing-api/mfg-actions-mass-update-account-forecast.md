---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c21163b4f6fd2ea3f6919c411e6e306c37710384ed300e21f3553ba34774e651
title: Mass Update Account Forecast Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/mfg-actions-mass-update-account-forecast.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-actions-mass-update-account-forecast.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b8efb8435d32845f5e568ed547f39a6f28d6f64173412101909b9e2558f1d13
products:
  - Manufacturing
---

# Mass Update Account Forecast Action

Mass update account forecast fields for different products and periods with this single action.

**note:** These actions update the forecast data in your Salesforce org. You must perform a database rollback to undo these actions.

This object is available in API version 48.0 and later for users with Manufacturing Cloud license.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/massUpdateAccountForecast`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`entityId`|string|The ID of the forecast to mass update.|
|`fieldToUpdate`|string|The developer name of an account product period forecast. For example, `ForecastedQuantity`|
|`periods`|anyType|Comma-separated list of period IDs.|
|`products`|anyType|Comma-separated list of account forecast product IDs.|
|`operation`|string|Operation for mass update. Valid values are `IncreaseBy` `DecreaseBy` `ReplaceWith`.|
|`numericvalue`|double|Numeric value to use in the operation for mass update. Can be any number up to 15 digits.|
|`numericValueType`|string|Type of operation for mass update. Valid values are `Percentage` `Absolute`.|
|`adjNote`|string|Any comments on the mass update operation.|

## Usage

**Sample Request**

The following example shows how to mass update forecast fields:


```nolang
{
“entityId”: “a07B0000007qbQOIAY”,
“fieldToUpdate”: “DiscountPercentage”,
“periods”: “[”a07B0000007qbQOIAY“,”a07B0000007qbQOIAY“]”,
“products”: “[”a07B0000007qbQOIAY“,”a07B0000007qbQOIAY“]”,
“operation”: “ReplaceWith”,
“numericvalue”: 10,
“numericValueType”: “Percentage”,
“adjNote”: “Percentage updated.”
}

```

