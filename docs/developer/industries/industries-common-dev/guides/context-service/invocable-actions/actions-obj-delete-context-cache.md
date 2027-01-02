---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6e1db65d7fd2aa4170df1b30ca0088219698b9bd7cb8538d28cbd2b540964c9
title: Delete Context Cache Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/invocable-actions/actions-obj-delete-context-cache.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/actions-obj-delete-context-cache.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 316060bf88e2d54e536a79c0065d3bfc8e6d976a6ceb691bdcdb98a2eb342103
products:
  - Industry Solutions
---

# Delete Context Cache Action

Delete the specified context instance from the in-memory context cache using the provided context ID. This action removes the cached data maintained by the context cache service without performing any database write operations.

This action is available in API version 63.0 and later.

## Special Access Rules

Available in Developer, Enterprise, Professional, and Unlimited editions for Industries clouds where Context Service is enabled.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/deleteContextCache`

Where `XX.X` is the latest API version.

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

| Input       | Type   | Description                           |
| ----------- | ------ | ------------------------------------- |
| `contextId` | string | Required. ID of the context instance. |

## Outputs

None.

## Example

- POST

  - : This sample request is for the Delete Context Cache action.

    

    ```nolang
    {
      "inputs": [
        {
          "contextId": "0000000a07da09100251752497651022c35b6150a4d04cd6a84bf1a0439cc609"
        }
      ]
    }
    ```
