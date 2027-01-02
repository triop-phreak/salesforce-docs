---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d24794506d6b95a0d222ffbdaf627c9e30f219250449ac53ffe3230c2d546749
title: Persist Context Data Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/invocable-actions/actions-obj-persist-context-data.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/actions-obj-persist-context-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 368a4fcd68f44e3e03bffc9940c1629e045bd8cf5c2c83c88ecd8343b3096ff2
products:
  - Industry Solutions
---

# Persist Context Data Action

Store cached context data associated with a context mapping ID in a Salesforce record.

This action is available in API version 59.0 and later.

## Special Access Rules

Available in Developer, Enterprise, Professional, and Unlimited editions for Industries clouds where Context Service is enabled.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/persistContextData`

Where `XX.X` is the latest API version.

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

| Input              | Type   | Description                                                                                                                                               |
| ------------------ | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `contextId`        | string | Required. The ID of the context data record with cached data that's to be stored in the database.                                                         |
| `contextMappingId` | string | Optional. The Context Mapping record ID or Name that's used to transform cached context data into the associated fields of the related Salesforce record. |
| `trackingId`       | string | Optional. The ID of a Context Mapping record that's used to transform cached context data into the associated fields of the related Salesforce record.    |

## Outputs

| Output        | Type   | Description                                                                                                         |
| ------------- | ------ | ------------------------------------------------------------------------------------------------------------------- |
| `referenceId` | string | The ID of a response event that's used to track the request processing status and to get the full request response. |

## Usage

Persist Context Data invocable action is a wrapper over Persist Context data Connect API. It provides the ability to store the context data present in cache to database. Any update in context data can be persisted in database, if required.

## Example

- POST

  - : This sample request is for the Persist Context Data action.

    

    ```nolang
    {
      "inputs": [
        {
          "contextId": "0000000a07da09100251752497651022c35b6150a4d04cd6a84bf1a0439cc609",
          "contextMappingId": "16Pxx0000004CCGEA2",
          "trackingId": "16Pxx0000004CCGEA2"
        }
      ]
    }
    ```

    This sample response is for the Persist Context Data action.

    

    ```nolang
    {
      "actionName": "persistContextData",
      "errors": null,
      "invocationId": null,
      "isSuccess": true,
      "outputValues": {
        "referenceId": "16Pxx0000004CAeEAM"
      },
      "sortOrder": -1,
      "version": 1
    }
    ```
