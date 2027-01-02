---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c86773e7b38472593b5a51177cbd3e7790fc88996e1513c1f6e973cb2258a37
title: Mass Update Advance Account Forecast Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/actions-mass-update-advaccount-forecast.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/actions-mass-update-advaccount-forecast.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6dca7cb2ded0861f78c5f43110e4149a711b01cf0c6a058b812386928e8016b
products:
  - Manufacturing
---

# Mass Update Advance Account Forecast Action

Update a measure of AdvAccountForecastFact records based on filter condition of the selected list view.

For more information about how the massUpdateAdvAccountForecast action calculates the advanced account forecasting, see [Use Manufacturing Actions in Flow Builder and Process Builder](https://help.salesforce.com/s/articleView?id=ind.admin_manufacturing_standard_invocable_actions.htm&type=5) in Salesforce Help. This action is available in API version 56.0 and later.

To use this resource, you must have the Manufacturing Cloud and Advance Account Forecasting feature are enabled in your Salesforce org. See [Enable Advanced Account Forecasting](https://help.salesforce.com/s/articleView?id=sf.aaf_admin_enable.htm).

## Special Access Rules

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/massUpdateAdvAccountForecast`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`actionType`|String|Required.<br/>The type of action to be performed on the selected measure. Valid values are:<br/> <ul><li>`DecreaseBy`</li><li>`IncreaseBy`</li><li>`ReplaceWith`</li></ul>|
|`forecastReferenceId`|String|Required.<br/>The ID of the advanced account forecast set use record or advanced account forecast set partner record to be updated.|
|`isPercent`|Boolean|Required.<br/>Specifies whether the values are a percentage (`true`) or not (`false`).<br/> The default value is `false`.|
|`listViewId`|String|Required.<br/>The ID of the list view record that contains the filtered forecast fact records to be updated.|
|`measureFieldName`|String|Required.<br/>The API name of a measure field on the list view object to be updated in the forecast records.|
|`value`|String|Required.<br/>The value to use to update the measure.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`errors`|List\<String>|A list of error messages if the operation fails.|
|`isSuccess`|Boolean|Indicates whether the operation is successful or not.|

## Examples

**Sample Request**


```nolang
{"inputs" : [{
  "actionType": "Increase By",
  "forecastReferenceId": "0ogT10000000BekIAE",
  "isPercent": false,
  "listViewId": "00BT1000000WIUxMAO",
  "measureFieldName": "custom_measure__c",
  "value": "1"
}]}
```

**Sample Response**


```nolang
[ {
  "actionName" : "massUpdateAdvAccountForecast",
  "errors" : null,
  "isSuccess" : true
} ]
```

