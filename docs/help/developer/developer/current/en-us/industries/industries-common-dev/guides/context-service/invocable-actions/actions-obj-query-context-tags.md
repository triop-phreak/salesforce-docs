---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 269f8f4aa50971b8c3579177247f0600a5a1989e544685d5215d12762e72ec03
title: Query Context Tags Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/invocable-actions/actions-obj-query-context-tags.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/actions-obj-query-context-tags.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20f665951cfa836c86b33f42b4de5dd02235718aef48aa4dfdb45524c12db835
products:
  - Industry Solutions
---

# Query Context Tags Action

Query the tag values from an instance that are associated with a context definition.

This action is available in API version 63.0 and later.

## Special Access Rules

Available in Developer, Enterprise, Professional, and Unlimited editions for Industries clouds where Context Service is enabled.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/queryContextTags`

Where `XX.X` is the latest API version.

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

| Input       | Type   | Description                                   |
| ----------- | ------ | --------------------------------------------- |
| `contextId` | string | Required. The ID of the context instance.     |
| `tagsList`  | string | Required. A collection of tags to be queried. |

## Outputs

| Output        | Type   | Description                                 |
| ------------- | ------ | ------------------------------------------- |
| `queryResult` | string | The output of the queried context instance. |

## Example

- POST

  - : This sample request is for the Query Context Tags action.

    

    ```nolang
    {
      "inputs": [
        {
          "contextId": "0000000a07da09100251752497651022c35b6150a4d04cd6a84bf1a0439cc609",
          "tagList": [
            "Account_Name",
            "Contact_LastName"
          ]
        }
      ]
    }
    ```

    This sample response is for the Query Context Tags action.

    

    ```nolang
    {
      "actionName": "queryContextTags",
      "errors": null,
      "invocationId": null,
      "isSuccess": true,
      "outputValues": {
        "queryResult": {
          "Contact_LastName": [
            {
              "tagValue": "Miller",
              "dataPath": [
                "0000000a07da09100251752497651022c35b6150a4d04cd6a84bf1a0439cc609",
                "account1",
                "contact1"
              ],
              "eTag": "fba12e2955bf4a46354fee73ee8b238c",
              "weakEtag": 0
            }
          ],
          "Account_Name": [
            {
              "tagValue": "AcmeFlow",
              "dataPath": [
                "0000000a07da09100251752497651022c35b6150a4d04cd6a84bf1a0439cc609",
                "account1"
              ],
              "eTag": "fa0867f98939f191957687c1456715f7",
              "weakEtag": 0
            }
          ]
        }
      },
      "sortOrder": -1,
      "version": 1
    }
    ```
