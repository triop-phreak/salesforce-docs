---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c30264bc088db77ed193d1341d3b21c938a7a785a8e85dc949b3b7b911eae1f
title: Refresh Usage Entitlement Bucket Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/invocable-actions/actions-obj-refresh-usage-entitlement-bucket.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-refresh-usage-entitlement-bucket.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 343a9a3cb7d6fcf27986ccc04babf1f8c3af1f5d4aa4d5d95151c527574410d4
products:
  - Revenue Cloud
---

# Refresh Usage Entitlement Bucket Action

Refresh entitlements by evaluating the usage entitlement bucket records and creating a new usage entitlement entry.

This action is available in API version 63.0 and later.

## Special Access Rules

The Refresh Usage Entitlement Bucket action is available in Enterprise, Developer, and Unlimited Editions where Usage Management is enabled. To use this action, you need the Usage Management Run Time User permission.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/refreshUsageEntitlementBucket`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`transactionUsageEntitlementId`|string|Required. ID of the transaction usage entitlement record that's associated with the usage entitlement buckets that you need to refresh.|

## Outputs

None.

## Example

**POST**

This example shows a sample request for the Refresh Usage Entitlement Bucket action.


```nolang
{
  "inputs": [
    {
      "transactionUsageEntitlementId": "3ttDU00000000iZYAQ"
    }
  ]
}
```

This example shows a sample response for the Refresh Usage Entitlement Bucket action.


```nolang
{
  "actionName": "refreshUsageEntitlementBucket",
  "errors": null,
  "isSuccess": true
}
```

**See Also**  


-   [*Salesforce Help*: Permission Set Licenses, Personas, and User Permissions for Usage Management](https://help.salesforce.com/s/articleView?id=ind.um_usage_management_psls_and_personas.htm)

