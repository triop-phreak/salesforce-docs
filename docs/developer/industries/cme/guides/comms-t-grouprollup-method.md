---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ecb91cda920e20cb87e35761789dda265e2eeb53d0c035274bb481a8680f62a
title: groupRollup Method
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-grouprollup-method.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-grouprollup-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b055d7654001f6fd074ca1a6212c7a83f4e7a1c5ca8c6dc39655d64d422c5d4
products:
  - Industry Solutions
---
# groupRollup Method

Calculates the pricing rollups (OneTime, Recurring, Usage) for a group.



## Class






## Input Parameters



| Parameter    | Required                                          | Description                                       |
| ------------ | ------------------------------------------------- | ------------------------------------------------- |
| parentId     | Required                                          | Opportunity ID.                                   |
| contextId    | Required                                          | Parent cart Id (Master/Enterprise Quote/Order Id) |
| groupId      | Required                                          | Group ID.                                         |
| groupCartId  | Optional: Required only if groupId is not passed. | Group Cart Id.                                    |
| groupFields  | Optional                                          | Group Field list.                                 |
| masterFields | Optional                                          | Master Field list.                                |
| quoteFields  | Optional                                          | Quote Field list.                                 |

## Output Parameters

| Parameter | Description           |
| --------- | --------------------- |
| message   | In case of any error. |


## Example Input Data



```
{"groupId": "a3O3t000003ADvzEAG", "contextId": "0Q03t000001ugKu", "parentId": "0063t00000tPwO7"}
```

## Example Output Data



```
{"message": "Not able to find out Group"}"error":"OK"}
```
