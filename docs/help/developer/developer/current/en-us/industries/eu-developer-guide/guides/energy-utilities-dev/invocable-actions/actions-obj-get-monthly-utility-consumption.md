---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b632433e51f0f3d94bf83638a70a240147cb4b3ef543964759a944e30334e19f
title: Get Monthly Utility Consumption Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/invocable-actions/actions-obj-get-monthly-utility-consumption.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-get-monthly-utility-consumption.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b487b2d0940c4d9236f0addd74149716578a83035e36ee7db5ad4f009853f17a
products:
  - Energy and Utilities
---

# Get Monthly Utility Consumption Action

Query Customer Data Platform calculated insights to retrieve monthly utility consumption data for trend analysis and recommendations.

This action is available in API version 60.0 and later.

## Special Access Rules

The Get Monthly Utility Consumption action is available in Enterprise and Unlimited Editions with Energy and Utilities Cloud. The org must have Data Cloud (Customer Data Platform) enabled with the relevant calculated insight configured.

## Supported REST HTTP Methods

**URI:** `/services/data/v60.0/actions/standard/getMonthlyUtilityConsumption`

**Formats:** JSON, XML

**HTTP Methods:** GET

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`dataSpaceApiName`|string|Optional.<br/> API name of the Data Cloud data space. Defaults to `Default`.|
|`calculatedInsightApiName`|string|Required.<br/> API name of the calculated insight that supplies consumption data.|
|`consumptionRequestFilter`|Object|Required.<br/> Filter criteria for the consumption query. Contains these fields.<br/> **`servicePointExternalId` (string, required)**: External ID of the service point.<br/> **`monthLimit` (integer, optional)**: Number of months of consumption data to retrieve.<br/> **`completeMonthsOnly` (boolean, optional)**: When `true`, includes only complete calendar months.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`consumptionDetails`|Object[]|List of monthly consumption records. Each item contains these fields.<br/> **`month` (string)**: Month identifier for the consumption record.<br/> **`consumption` (number)**: Consumption value for the month.<br/> **`uom` (string)**: Unit of measure for the consumption value.|

## Example

- POST

    - : This sample request is for the Get Monthly Utility Consumption action.

      
      ```nolang
      {
        "inputs": [
          {
            "calculatedInsightApiName": "MonthlyConsumption__cio",
            "consumptionRequestFilter": {
              "servicePointExternalId": "SP456",
              "monthLimit": 3,
              "completeMonthsOnly": true
            }
          }
        ]
      }
      ```

      This sample response is for the Get Monthly Utility Consumption action.

      
      ```nolang
      [
        {
          "actionName": "getMonthlyUtilityConsumption",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outputValues": {
            "consumptionDetails": [
              {
                "month": "2026-04",
                "consumption": 980,
                "uom": "kWh"
              },
              {
                "month": "2026-05",
                "consumption": 1000,
                "uom": "kWh"
              }
            ]
          },
          "sortOrder": -1,
          "version": 1
        }
      ]
      ```

