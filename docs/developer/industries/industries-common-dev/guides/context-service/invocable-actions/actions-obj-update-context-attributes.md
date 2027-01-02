---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e6630115ac60a75e1a2cb5b089670a478df3a8147b49668ea45c5d36151867e
title: Update Context Attributes Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/invocable-actions/actions-obj-update-context-attributes.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/actions-obj-update-context-attributes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d790d29875deee1e43d032ae56636f0d077f6700188590fef2ba910a37fb67e
products:
  - Industry Solutions
---

# Update Context Attributes Action

Update the attributes in the context instance using tags.

This action is available in API version 63.0 and later.

## Special Access Rules

Available in Developer, Enterprise, Professional, and Unlimited editions for Industries clouds where Context Service is enabled.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/updateContextAttributes`

Where `XX.X` is the latest API version.

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

| Input                      | Type   | Description                                                         |
| -------------------------- | ------ | ------------------------------------------------------------------- |
| `contextId`                | string | Required. ID of the context instance.                               |
| `nodePathAndUpdatedValues` | string | Optional. The JSON containing the node path and its updated values. |

## Outputs

None.

## Example

- POST

  - : This sample request is for the Update Context Attributes action.

    

    ```nolang
    {
      "inputs": [
        {
          "contextId": "0000000a07da09100251752497651022c35b6150a4d04cd6a84bf1a0439cc609",
          "NodePathAndUpdatedValues": [
            {
              "nodePath": {
                "dataPath": [
                  "account1",
                  "contact1"
                ]
              },
              "tagValues": [
                {
                  "tagName": "Contact_LastName",
                  "tagValue": "UPDATED_MILLER"
                }
              ]
            }
          ]
        }
      ]
    }
    ```
