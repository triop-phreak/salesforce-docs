---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec106d5ace3ecd691c1b41a08bd52c48bd70e1446dd51fb04b52531e348a6cbc
title: Perform Contract Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/invocable-actions/actions-obj-perform-contract.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/actions-obj-perform-contract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb68060e6cf56b2c54e2a46feac94650e523e7ce30bbf358fcd93004dd91ee96
products:
  - Industry Solutions
---

# Perform Contract Action

Perform actions on a contract based on its status.

This action is available in API version 61.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/performContractAction`

Where `XX.X` is the latest API version.

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

| Input        | Type    | Description                                                                                        |
| ------------ | ------- | -------------------------------------------------------------------------------------------------- |
| `actionData` | String  | JSON expression that contains the additional data necessary to perform the action on the contract. |
| `actionName` | ID      | Required.<br>API name of the action to perform on the contract.                                    |
| `contractId` | Boolean | Required.<br>ID of the contract to perform the action on.                                          |

## Output

| Output       | Type   | Description                                     |
| ------------ | ------ | ----------------------------------------------- |
| `contractId` | String | ID of the contract the action was performed on. |

## Usage

- Sample Input

  - : This sample request is for the Perform Contract action.

    

    ```nolang
    {
      "contractId": "800SG00000HtyxxYAB",
      "actionName": "activateContract"
      "actionData": "{\"testField\": \"testVal\"}"
    }
    ```

- Sample Output

  - : This sample response is for the Perform Contract action.

    

    ```nolang
    {
      "contractId": [
        "800SB00000KLbHxxA1"
      ]
    }
    ```
