---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0fdf9b21565fd88e798bf194ee069d3c04343e6963d79a5cf00059d70362ae8
title: Get Product Records By Product IDs Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/invocable-actions/actions-obj-get-prodt-rec-by-prodt-ids.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/actions-obj-get-prodt-rec-by-prodt-ids.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e6a349a7c74ac9bd30096b359230fd5d93da00c2e8796e355778e9597a4d703
products:
  - Media
---

# Get Product Records By Product IDs Action

Fetch a list of product records based on a provided list of product IDs.

This action is available in API version 68.0 and later.

## Special Access Rules

To access this action, ensure that you have the Media Cloud Base user permission set enabled.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/getProdtRecByProdtIds`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`productIds`|string array[]|Required.<br/> The collection of IDs of the product records to be fetched.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`productList`|Apex[]|The list of product records that are fetched for the provided IDs.|
|`isSuccess`|boolean|Indicates whether the process to fetch product records was executed.|
|`errorCode`|string|The code of the error if the action fails.|
|`errorMessage`|string|The error message if the action fails.|

## Example

- POST

    - : This sample request is for the Get Product Records By Product IDs action.

      
      ```nolang
      {
        "inputs": [
          {
            "productIds": [
              "01txx0000004CjrAAE",
              "01txx0000004CjsAAE"
            ]
          }
        ]
      }
      ```

      This sample response is for the Get Product Records By Product IDs action.

      
      ```nolang
      [
        {
          "actionName": "getProdtRecByProdtIds",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outputValues": {
            "productList": [
              {
                "Id": "01txx0000004CjrAAE",
                "Name": "Prime Time Video Package"
              }
            ],
            "isSuccess": true,
            "errorCode": null,
            "errorMessage": null
          },
          "sortOrder": -1,
          "version": 1
        }
      ]
      ```

