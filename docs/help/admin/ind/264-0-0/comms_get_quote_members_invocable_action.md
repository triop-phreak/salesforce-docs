---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 210674035a1b906eeef71a86a571ec31d630c4a5fb58f4efa7a45d0fa4dc71bf
title: Get Quote Members Invocable Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_get_quote_members_invocable_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_get_quote_members_invocable_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 475e6a1112dff7cae5e5b1119ce6ccb5bb81ef21fd61ab8f2be88c7863444b72
description: Use this action to get all quote members associated with a given quote. For example, you can retrieve all member data to calculate volume-based discounts across a specific enterprise quote.
products:
  - Communications
release: "264"
---
# Get Quote Members Invocable Action

Use this action to get all quote members associated with a given quote. For example, you can retrieve all member data to calculate volume-based discounts across a specific enterprise quote.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Input Values

  
| Parameter | Description | Data Type |
| --- | --- | --- |
| quoteId | The ID of the quote to get members for. | String |
| queryOffset | The offset used to fetch member data. | String |
| pageSize | The number of members to fetch. | String |
| sortByField | The field name to sort the results by. | String |
| sortDirection | The sort direction, for example, ASC or DESC. | List of String |
| searchText | The text to search for in members. | String |
| searchByFields | A comma-separated list of fields to search in. | String |
| returnFields | A comma-separated list of fields to return. | List of String |
| groupByField | The field name to group results by. | String |
| includeOptions | The include option, for example, defaultFields or allFields. | String |
| additionalFilters | Additional filters formatted as a JSON string. | String |

## Output Values

  
| Parameter | Description | Data Type |
| --- | --- | --- |
| outputMessage | A message containing the details of the output. | String |
| quoteMembers | A list of quote members. | List of String |
| errorMessage | A message explaining why the data couldn't be fetched. | String |

## Example

JSON Request

```json
{
  "inputs": [
    {
      "quoteId": "0Q0Ij000000TOvMKAW",
      "checkAsyncJobStatus": false,
      "offset": "0",
      "pageSize": "3",
      "sortByField": "LastModifiedDate",
      "sortDirection": "DESC",
      "searchText": "PLOT",
      "searchByFields": "Name",
      "fields": "Name",
      "include": "defaultFields"
    }
  ]
}
```

JSON Response Body

```json
[
 {
   "actionName": "{namespace}__B2BCmexGetMembersInvocable",
   "errors": null,
   "invocationId": null,
   "isSuccess": true,
   "outcome": null,
   "outputValues": {
     "error": null,
     "members": [List of Members],
     "message": null
   },
   "sortOrder": 0,
   "version": 1
 }
]
```