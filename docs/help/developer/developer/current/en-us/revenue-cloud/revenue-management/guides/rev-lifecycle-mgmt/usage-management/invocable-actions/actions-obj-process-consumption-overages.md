---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92be66e52dffca408f5c93713c8497140df09e7c4312d485dfcf832ed6361b0e
title: Process Consumption Overages Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/invocable-actions/actions-obj-process-consumption-overages.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-process-consumption-overages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 068f339777a592411ef59cd388a18c00c5d67ea6caca5b3e88e6bfef6ecfea7b
products:
  - Revenue Cloud
---

# Process Consumption Overages Action

Process consumption overages for the usage summary records with `SummaryComplete` status. This action uses the entitlement service to process the overages.

This action is available in API version 63.0 and later.

## Special Access Rules

The Process Consumption Overages action is available in Enterprise, Developer, and Unlimited Editions where Usage Management is enabled. To use this action, you need the Usage Management Run Time User permission.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/processConsumptionOverages`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`usageRatableSummaryId`|string|Required. ID of the usage ratable summary record that contains the consumption details, and is used to calculate consumption overages and create usage entitlement entry records.|

## Outputs

None.

## Example

**POST**

This example shows a sample request for the Process Consumption Overages action.


```nolang
{
  "inputs": [
    {
      "usageRatableSummaryId": "3ttDU00000000iZYAQ"
    }
  ]
}
```

This example shows a sample response for the Process Consumption Overages action.


```nolang
{
  "actionName": "processConsumptionOverages",
  "errors": null,
  "isSuccess": true
}
```

**See Also**  


-   [*Salesforce Help*: Permission Set Licenses, Personas, and User Permissions for Usage Management](https://help.salesforce.com/s/articleView?id=ind.um_usage_management_psls_and_personas.htm)

