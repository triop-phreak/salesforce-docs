---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4db68e64062387cf90a622a5953e2c1d239e72e1590aecf737563cbe1aff196c
title: createOrderAndSubmit Method
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-createorderandsubmit-method.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-createorderandsubmit-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f7d043f0ffb2af96cc5ea1949f0e51232e768e8b6c6e518cd55a60029240fc4
products:
  - Industry Solutions
---
# createOrderAndSubmit Method

Starts the checkout batch job for a group.



## Class






## Input Parameters



| Parameter      | Required                     | Description        |
| -------------- | ---------------------------- | ------------------ |
| opportunityId  | Required                     | Opportunity ID.    |
| cartType       | Optional: Defaults to Quote. | Quote or Order.    |
| groupId        | Required                     | Group ID.          |
| groupIds       | Optional                     | List of Group Ids. |
| CheckoutIPName | Optional                     | Procedure Name.    |
| batchSize      | Optional: Defaults to 1.     | Batch Size.        |

## Output Parameters

| Parameter    | Description              |
| ------------ | ------------------------ |
| isJobStarted | Returns a boolean value. |
| message      | In case of any error.    |

## Example Input Data



```
{"opportunityId":'0063t00000tPCmM", "cartType": "Quote", "groupId": "a3O3t000003ADvG"}
```

## Example Output Data



```
{"isJobStarted":true}
```
