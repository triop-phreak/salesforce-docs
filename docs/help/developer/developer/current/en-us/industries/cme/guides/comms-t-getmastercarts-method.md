---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05df5b5affd0530f290f2aae5bf9d389672500b83dcf7a7399c4337359ad23bd
title: getMasterCarts Method
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-getmastercarts-method.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-getmastercarts-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a18072409c513e2ff3231385254febb969fac50148a4dbedf9224dfa1c70d2f
products:
  - Industry Solutions
---
# getMasterCarts Method

Returns a list of master carts (quotes and orders) for an opportunity.



## Class






## Input Parameters



| Parameter | Required                         | Description     |
| --------- | -------------------------------- | --------------- |
| parentId  | Required                         | Opportunity ID. |
| cartType  | Optional: Default value is Quote | Quote or order. |

## Output Parameters

| Parameter | Description                              |
| --------- | ---------------------------------------- |
| result    | Contains an array of master cart object. |

## Example Input Data



```
{"parentId":"0064x000002RPeOAAW","cartType":"Quote"}
```

## Example Output Data



```
{"result":[{"attributes":{"type":"Quote","url":"/services/data/v50.0/sobjects/Quote/0Q04x000000gUjNCAU"},"Id":"0Q04x000000gUjNCAU","Name":"M-2","RecordTypeId":"0124x000000t0c8AAA"},{"attributes":{"type":"Quote","url":"/services/data/v50.0/sobjects/Quote/0Q04x000000gTvPCAU"},"Id":"0Q04x000000gTvPCAU","Name":"M-1","RecordTypeId":"0124x000000t0c8AAA"}],"error":"OK"}
```
