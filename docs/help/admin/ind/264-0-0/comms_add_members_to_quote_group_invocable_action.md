---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c71b98f46207bb4d30d087c857bf3c642416a0c3edfec01ae11678738ce20398
title: Add Members to Quote Group Invocable Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_add_members_to_quote_group_invocable_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_add_members_to_quote_group_invocable_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73c78691730e0b6d5d2e6afbd17a06eda234758cc06a88485a928991a7a2d9d2
description: Use this action to add quote members to a specific quote group. For example, build scripts that automatically sort and assign subscribers to department-based quote groups during bulk imports.
products:
  - Communications
release: "264"
---
# Add Members to Quote Group Invocable Action

Use this action to add quote members to a specific quote group. For example, build scripts that automatically sort and assign subscribers to department-based quote groups during bulk imports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Input Values

  
| Parameter | Description | Data Type |
| --- | --- | --- |
| quoteId | The ID of the quote. | String |
| quoteGroupId | The ID of the quote group to add members to. | String |
| quoteMembers | A list of member information to add to the group. | List of String |
| checkAsyncJobStatus | A Boolean value that indicates whether to check for running asynchronous jobs before adding members. | Boolean |

## Output Values

  
| Parameter | Description | Data Type |
| --- | --- | --- |
| isSuccess | A Boolean value that indicates whether the operation succeeded. | Boolean |
| quoteGroupId | The ID of the quote group where members were added. | String |
| errorMessage | A message explaining why the opportunity couldn't be created. | String |

## Example

JSON Request

```json
{
  "inputs": [
    {
      "quoteId": "0Q03h000000dD3f",
      "quoteGroupId": "a453h000000QRgF",
      "checkAsyncJobStatus": true,
      "members": [
        {
          "Id": "a5X3h000000vACv"
        },
        {
          "Id": "a5X3h000000vAD0"
        }
      ]
    }
  ]
}
```

JSON Response Body

```json
[
  {
    "actionName": "devops001gs0__B2BCmexAddMemQGInvocable",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "success": true,
      "quoteGroupId": "a453h000000QRgFAAW",
      "error": null
    },
    "sortOrder": 0,
    "version": 1
  }
]
```