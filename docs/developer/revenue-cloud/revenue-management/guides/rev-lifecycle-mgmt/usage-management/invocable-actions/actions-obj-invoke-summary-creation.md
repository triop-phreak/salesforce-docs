---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4d22fd245cbbabfdf2dcc870c1c7899fc10eab4f966bcf9be914eb4ec24cbf6
title: Invoke Summary Creation Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/invocable-actions/actions-obj-invoke-summary-creation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-invoke-summary-creation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5e7598480a303fcb9b464d0fe23c6df33799f626a2954b1b57041c7a9aa4d91
products:
  - Revenue Cloud
---

# Invoke Summary Creation Action

Invoke the service that creates various summaries, such as usage, ratable, and liable summaries where the usage amount is zero. The service also checks and updates the billing period of the usage entitlement account if the billing period is expired.

This action is available in API version 63.0 and later.

## Special Access Rules

The Invoke Summary Creation action is available in Enterprise, Developer, and Unlimited Editions where Usage Management is enabled. To use this action, you need the Usage Management Run Time User permission.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/invokeSummaryCreationService`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`usageEntitlementAccountId`|string|Required. ID of the usage entitlement account record that’s used to create summaries.|

## Outputs

None.

## Example

**POST**

This example shows a sample request for the Invoke Summary Creation action.


```nolang
{
  "inputs": [
    {
      "usageEntitlementAccountId": "3ttDU00000000iZYAQ"
    }
  ]
}
```

This example shows a sample response for the Invoke Summary Creation action.


```nolang
{
  "actionName": "invokeSummaryCreationService",
  "errors": null,
  "isSuccess": true
}
```

**See Also**  


-   [*Salesforce Help*: Permission Set Licenses, Personas, and User Permissions for Usage Management](https://help.salesforce.com/s/articleView?id=ind.um_usage_management_psls_and_personas.htm)

