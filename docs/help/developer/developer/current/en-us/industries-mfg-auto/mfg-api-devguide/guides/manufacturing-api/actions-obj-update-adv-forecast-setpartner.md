---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9db563aa539b0fbef949181aa5f60bcc22d4cf30cc78d413e1502663ccdc5f8d
title: Update Advanced Account Forecast Set Partner Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/actions-obj-update-adv-forecast-setpartner.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/actions-obj-update-adv-forecast-setpartner.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 91ff9922953ccbbbe24cb80187895b86ec4e7e2290d8f19b0adb1ef6487af941
products:
  - Manufacturing
---

# Update Advanced Account Forecast Set Partner Action

Updates the status of the Advanced Account Forecast Set Partner record after the forecast data for a given combination of account and forecast set has been generated.

For more information about how the updateAdvancedAccountForecastSetPartner action updates the status, see [Calculate Account Forecasts Using Flows](https://help.salesforce.com/s/articleView?id=ind.admin_aaf_flow_calculate_acccount_forecasts.htm&type=5) in Salesforce Help.

This object is available in API version 53.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/updateAdvancedAccountForecastSetPartner`

**Formats:** JSON

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`accountId`|string|The ID of an account record.|
|`forecastSetId`|string|Required. The ID of the advanced account forecast set associated with the account.|
|`status`|string|The status to be set for the Advanced Account Forecast Set Partner record.<br/>Possible values are:<br/> <ul><li>`Active`</li><li>`Inactive`</li></ul> <br/>The status can be changed from `Draft` to `Active` or `Active` to `Inactive`.<br/> Note: When you don’t specify a status, by default the status of the Advanced Account Forecast Set Partner record is set from `Draft` to `Active`.|

## Usage

**JSON Sample Requests**

This example sets the status for the Account Forecast Set Partner record with given forecast set ID and account ID to `Active`.


```nolang
{
   "inputs":[{
      "forecastSetId" : "0ni5sajb8347k3s",
      "accountId" : "001jsdhsdjo457",
      "status" : "Active"
   }]
}
```

This example sets the status for all the Forecast Set Partner records with the given forecast set ID to `Active`.


```nolang
{
   "inputs":[{
      "forecastSetId" : "0ni5sajb8347k3s"
   }]
}
```

This example sets the status for all the Forecast Set Partner records with the given forecast set ID to `Inactive`.


```nolang
{
   "inputs":[{
      "forecastSetId" : "0ni5sajb8347k3s",
      "status" : "Inactive"
   }]
}
```

**JSON Sample Response**


```nolang
[ {
  "actionName" : "updateAdvancedAccountForecastSetPartner",
  "errors" : null,
  "isSuccess" : true,
  "outputValues" : null
} ]
```

