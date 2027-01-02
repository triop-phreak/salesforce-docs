---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9cc8589807066b55b36f9f067db11f720c7fc8f7970aa6d500919433cae23239
title: Run Salesforce Pricing Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/invocable-actions/actions-obj-run-salesforce-pricing.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-run-salesforce-pricing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d2aa2e2b17e665124b944d1b8fd9649f00df12368ce39392d24f0abbfd09710
products:
  - Revenue Cloud
---

# Run Salesforce Pricing Action

Invoke the Pricing Connect API by providing the context, pricing procedure, and price waterfall details.

This action is available in API version 60.0 and later. You can use this action with Flows only. To use this action with an API tool such as Postman, see [Run Salesforce Headless Pricing Action](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/actions_obj_run_salesforce_headless_pricing.htm).

## Special Access Rules

The Run Salesforce Pricing action is available in Developer, Enterprise, and Unlimited Editions where Salesforce Pricing is enabled.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/runSalesforcePricing`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`contextInstanceId`|string|Required. ID of the context data that’s used to build the pricing procedure. Get the context instance ID by invoking the Context Service API. See [Context Service (POST)](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/connect_resources_create_context.htm).|
|`discoveryProcedure`|string|Name of the discovery procedure that’s used to execute the discovery process of the pricing data.|
|`effectiveDate`|string|Date when the pricing rules, as specified in the pricing procedure, are applied. The `effectiveDate` parameter determines which pricing procedure to execute when multiple active versions of pricing procedures are available with different date ranges.|
|`isDeveloperName`|boolean|Indicates whether the input value in a procedure must use the API name of the pricing (`true`) or the field name (`false`).|
|`isSkipWaterfall`|boolean|Indicates whether the price waterfall data must be generated (`true`) or not (`false`).|
|`pricingProcedureName`|string|Required. Name of the pricing procedure record that’s used to execute the pricing process.|
|`skipDiscovery`|boolean|Indicates whether to skip executing the discovery procedure (`true`) or not (`false`).|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`executionId`|string|ID of the executed pricing data.|

## Example

**POST**

This sample request is for the Run Salesforce Pricing action.


```nolang
{
  "inputs": [
    {
      "contextInstanceId": "32f2c894-ba5e-41c0-91e4-2ab5826f579b",
      "pricingProcedureName": "PricingAction",
      "isSkipWaterfall": false,
      "skipDiscovery": false,
      "isDeveloperName": true,
      "effectiveDate": "2023-11-16T12:20:00.000Z",
      "discoveryProcedure": "ES1"
    }
  ]
}
```

This sample response is for the Run Salesforce Pricing action.


```nolang
{
  "actionName": "runSalesforcePricing",
  "errors": null,
  "isSuccess": true,
  "outputValues": {
    "executionId": "2QTurzG2NRQ5bgrjvvqyh"
  },
  "version": 1
}
```

