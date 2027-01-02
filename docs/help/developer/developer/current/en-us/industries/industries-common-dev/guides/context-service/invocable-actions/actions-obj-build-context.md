---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fbd612aa5801e74880c9b29e4946dc22034b920d2b73873fb40078cfd6edd24
title: Build Context Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/invocable-actions/actions-obj-build-context.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/actions-obj-build-context.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2da94bf08a7e2756df493281f77407c31f22fb22f015a57897dc1c0737293c9
products:
  - Industry Solutions
---

# Build Context Action

Build and cache context data associated with a context definition.

This action is available in API version 59.0 and later.

## Special Access Rules

Available in Developer, Enterprise, Professional, and Unlimited editions for Industries clouds where Context Service is enabled.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/buildContext`

Where `XX.X` is the latest API version.

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

| Input                 | Type    | Description                                                                                                                            |
| --------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `contextData`         | string  | Optional. JSON data that's used to build context data.                                                                                 |
| `contextDefinitionId` | string  | Required. The ID or developer name of the context definition record that's used to build context data.                                 |
| `contextMappingId`    | string  | Optional. The context mapping record ID or name that identifies which Salesforce object and mappings to use for building context data. |
| `isTaggedData`        | boolean | Optional. Indicates whether the associated context node is tagged with a key (`true`) or not (`false`).                                |

## Outputs

| Output                | Type   | Description                                                                                                                  |
| --------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------- |
| `contextDefinitionId` | string | The ID or Developer Name of the Context Definition record that was used to build context data.                               |
| `contextId`           | string | ID of the cached context data.                                                                                               |
| `contextMappingId`    | string | The Context Mapping record ID or Name that identifies which Salesforce object and mappings to use for building context data. |

## Usage

Build context invocable action is a wrapper over Build Context business API. The API fetches the data passed in request and saves the data to the cache. This is useful when the same data is required in multiple steps of the process.

## Example

- POST

  - : This sample request is for the Build Context action. In this example, we are inserting new records to hydrate input values (input hydration). To use existing records instead, reference the IDs directly rather than providing full record data.

    

    ```nolang
    {
      "inputs": [
        {
          "contextDefinitionId": "AccountContextDef",
          "ContextData": {
            "Account": [
              {
                "id": "account1",
                "businessObjectType": "Account",
                "Name": "AcmeFlow",
                "Contact": [
                  {
                    "id": "contact1",
                    "businessObjectType": "Contact",
                    "FirstName": "John",
                    "LastName": "Miller",
                    "ParentReference": "account1"
                  }
                ]
              }
            ]
          },
        "contextMappingId": "accountmap1",
        "isTaggedData": false
        }
      ]
    }
    ```

    This sample response is for the Build Context action.

    

    ```nolang
    {
      "actionName": "buildContext",
      "errors": null,
      "invocationId": null,
      "isSuccess": true,
      "outputValues": {
        "contextDefinitionId": "11Oxx0000006PXVEA2",
        "contextId": "0000000a07da091002517526756248297be68492e6b442e8ad80182d518e45aa",
        "contextMappingId": "11jxx0000004L59AAE"
      },
      "sortOrder": -1,
      "version": 1
    }
    ```
