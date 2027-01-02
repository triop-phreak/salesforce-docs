---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e18cd5dc79d6fa68e4b85f9fbf2a56a9fa481eb830863bde99f7ccef03fe2cda
title: Delete Context Records Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/invocable-actions/actions-obj-delete-context-records.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/actions-obj-delete-context-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b278d62b85f2d45aa9a2585ae260c2ec610f9840ebdc105b0ac1112722e6609
products:
  - Industry Solutions
---

# Delete Context Records Action

Deletes one or more records from a context instance.

This action is available in API version 67.0 and later.

## Special Access Rules

Available in Developer, Enterprise, Professional, and Unlimited editions for Industries clouds where Context Service is enabled.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/deleteContextRecords`

Where `XX.X` is the latest API version.

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

| Input                | Type          | Description                                                                                                                                                                                                                                                               |
| -------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `contextId`          | string        | Required. ID of the context instance from which records are deleted.                                                                                                                                                                                                      |
| `dataPaths`          | List\<String> | Required. A collection of data path objects that identify the records to delete from the context instance. Each object contains a `dataPath` field whose value is a list of strings representing the hierarchical path from the root to the target record in the context. |
| `isPermanent​Delete` | boolean       | Optional. Indicates whether the record is permanently deleted (`true`) or not (`false`). The default value is `false`.                                                                                                                                                    |

## Usage

Use this action to delete one or more records from a context instance. By default, records are soft deleted. To permanently delete the records, set `isPermanentDelete` to `true`.

## Example

- POST

  - : This sample request is for the Delete Context Records action.

    

    ```nolang
    {
      "inputs": [
        {
          "contextId": "0000000a07da091002517526756248297be68492e6b442e8ad80182d518e45aa",
          "dataPaths": [
            { "dataPath": ["001xx000003GbMhAAK", "003xx000004Wia5AAC"] }
          ],
          "isPermanentDelete": false
        }
      ]
    }
    ```

    This sample response is for the Delete Context Records action.

    

    ```nolang
    [
      {
        "actionName": "deleteContextRecords",
        "errors": null,
        "isSuccess": true,
        "outputValues": {}
      }
    ]
    ```
