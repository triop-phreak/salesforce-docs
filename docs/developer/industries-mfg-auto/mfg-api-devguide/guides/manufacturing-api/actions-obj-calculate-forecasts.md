---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: adcc6394fed504bb48ad8c6bdee43f4dd536016efef3602c33fc887f6e6e101f
title: Calculate Advanced Account Forecasts Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/actions-obj-calculate-forecasts.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/actions-obj-calculate-forecasts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2e601c2d4ed5e958838d02397b8d3d7aa52a261851720070b9475ffb29f1fa7
products:
  - Manufacturing
---

# Calculate Advanced Account Forecasts Action

Calculate forecasts for an account based on the formulae associated with the forecast set.

For more information about calculating forecasts for an account, see [Use Manufacturing Actions in Flow Builder and Process Builder](https://help.salesforce.com/s/articleView?id=ind.admin_manufacturing_standard_invocable_actions.htm&type=5) in Salesforce Help.

This object is available in API version 52.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/calculateAdvancedAccountForecast`

**Formats:** JSON

**HTTP Methods:** GET, POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`accountId`|array|The ID of the account record for which to calculate the forecasts.|
|`forecastDataId`|array|The ID of the forecast data for which the forecast is being calculated.|
|`forecastSetId`|array|The ID of the forecast set associated with the forecast formulae to be used for calculation.|

## Usage

**JSON Sample Request**


```nolang
{
   "inputs":[{
      "forecastSetId":"0ni5sajb8347k3s",
      "accountId": "0yAxx00004000002AAA",
      "forecastDataId": "0r4ft8941574TRE78V"
   }]
}
```

**JSON Sample Response**


```nolang
[
{
   "errors":null,
   "isSuccess":true
}
]
```

