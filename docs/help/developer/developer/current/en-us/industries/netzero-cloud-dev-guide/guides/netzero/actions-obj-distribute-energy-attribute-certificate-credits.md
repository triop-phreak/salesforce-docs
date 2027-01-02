---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41a59f17a66a2acd41b1a4486ad779edbd1ad607117a6fc7fc906628d6d36b98
title: Distribute Energy Attribute Certificate Credits Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/actions-obj-distribute-energy-attribute-certificate-credits.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/actions-obj-distribute-energy-attribute-certificate-credits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9c7e9128f1c0d8a3efcc8a7d9566c5519e212417462ab15a033d82c801db806
products:
  - Net Zero
---

# Distribute Energy Attribute Certificate Credits Action

Claim renewable electricity usage in stationary asset energy use records. This action assists sustainability managers by allocating renewable energy certificates to these records, streamlining the process of claiming renewable electricity and reducing CO2 emissions.

This action is available in API version 60.0 and later.

## Special Access Rules

To access the Distribute Energy Attribute Certificate Credits action, you must have NZCMngEnrgyAttrCertCr org permission enabled. Admin can control user access to this feature in an org using MngEnrgyAttrCertCredit user permission.

## Supported REST HTTP Methods

**URI:** `/services/data/v54.0/actions/standard/dstrEnergyAttrCertCredits`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`allocationMethod`|string|Required. The method used to allocate the specified credits. Valid values are:<br/> <ul><li>`Default`</li><li>`Equally`</li><li>`HighestEmissionsFirst`</li><li>`HighestFactorFirst`</li><li>`StartDateAsc`</li><li>`StartDateDesc`</li></ul>|
|`city`|string|The city for which the stationary asset energy use records are filtered.|
|`country`|string|The country for which the stationary asset energy use records are filtered.|
|`endDate`|date|The end date to filter stationary asset energy use records. This is a required field when the Stationary Asset Energy Use IDs list is not specified.<br/>Valid date format is `YYYY-MM-DD`.|
|`energyAttributeCertCreditIds`|string|A comma-separated list of energy attribute certificate credit record IDs to be distributed.|
|`energyAttributeCertPurchaseId`|string|The ID of the energy attribute certificate purchase record to retrieve energy attribute certificate credit records.|
|`parentCompanyId`|string|The account ID of the parent company to retrieve stationary asset energy use records.|
|`startDate`|date|The start date to filter stationary asset energy use records. This is a required field when the Stationary Asset Energy Use IDs list is not specified.<br/>Valid date format is `YYYY-MM-DD`.|
|`state`|string|The state for which the stationary asset energy use records are filtered.|
|`stnryAssetCrbnFtprntId`|string|The ID of the stationary asset carbon footprint record to retrieve stationary asset energy use records.|
|`stationaryAssetEnergyUseIds`|string|A comma-separated list of stationary asset energy user record IDs for credit assignment|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`actionDetails`|string|Additional details about the action's execution.|

## Example

- GET

    - : This example shows how to get information about the Distribute Energy Attribute Certificate Credits action type.

      
      ```nolang
      curl --include --request GET \
      --header "Authorization: Authorization: Bearer 00DR...xyz" \
      --header "Content-Type: application/json" \
      "https://instance.salesforce.com/services/data/v51.0/actions/standard/dstrEnergyAttrCertCredits"
      ```

- POST

    - : Here’s a request to retrieve records of Stationary Asset Energy Use by applying search filters based on credit IDs.

      
      ```nolang
      {
        "inputs": [
          {
            "allocationMethod": "equally",
            "startDate": "2015-01-01",
            "endDate": "2015-12-31",
            "state": "California",
            "city": "San Francisco",
            "energyAttributeCertCreditIds": [
              "16Uxx0000004MRkEAM",
              "16Uxx0000002MRTkEAN"
            ]
          }
        ]
      }
      ```

      Here’s a response for this action.

      
      ```nolang
      [
        {
          "actionName": "dstrEnergyAttrCertCredits",
          "errors": null,
          "isSuccess": true,
          "outputValues": {
            "actionDetails": "The distribution process is in progress. Wait for the process to complete"
          },
          "version": 1
        }
      ]
      ```

