---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af218a9676a8c5d8ad787054a478992820c7e46f43da03769d8d3a2e50ed4d70
title: Compute Clean Energy Application Benefits Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/invocable-actions/actions-obj-compute-clean-energy-appln-ben.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-compute-clean-energy-appln-ben.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1fd25f69a695b6fef8da0a1147abfa58086d9fc4e2f186b4cf51f28125b54e5
products:
  - Energy and Utilities
---

# Compute Clean Energy Application Benefits Action

Calculate rebate amounts and benefits for a clean energy program application based on program rules, product specifications, and eligibility criteria.

This action is available in API version 60.0 and later.

## Special Access Rules

The Compute Clean Energy Application Benefits action is available in Enterprise and Unlimited Editions with Energy and Utilities Cloud and the Clean Energy Programs feature.

## Supported REST HTTP Methods

**URI:** `/services/data/v60.0/actions/standard/computeCleanEnergyApplnBen`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`applicationId`|string|Required.<br/> ID of the individual application record for which benefits are computed.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`computedBenefits`|Apex Object (`eucloudprogram__BenefitDetailsIAOutputList`)|List of computed benefit details for the application, including calculated rebate amounts, benefit categories, computation details, and eligibility confirmation.|

## Example

- POST

    - : This sample request is for the Compute Clean Energy Application Benefits action.

      
      ```nolang
      {
        "inputs": [
          {
            "applicationId": "0INxx0000004CmqAAE"
          }
        ]
      }
      ```

      This sample response is for the Compute Clean Energy Application Benefits action.

      
      ```nolang
      [
        {
          "actionName": "computeCleanEnergyApplnBen",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outputValues": {
            "computedBenefits": {
              "benefitDetails": [
                {
                  "benefitCategory": "Solar Rebate",
                  "computedAmount": 1500.00,
                  "isEligible": true
                }
              ]
            }
          },
          "sortOrder": -1,
          "version": 1
        }
      ]
      ```

