---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95d7083fda66baec93b9ce81ba676e9e347af55310001f7082f738ae7d6904e9
title: addToGroup Method
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-addtogroup-method.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-addtogroup-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4778a9f2a8259320a37cf2cd2add2553bab7c6b1744240a41e9b216607eb607b
products:
  - Industry Solutions
---
# addToGroup Method

Adds a service point to a group.



## Class






## Input Parameters



| Parameter   | Required                                         | Description                                                                                                                                                                                                                                                                                                                                    |
| ----------- | ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| parentId    | Required                                         | Opportunity ID.                                                                                                                                                                                                                                                                                                                                |
| contextId   | Required                                         | Parent cart Id (Master/Enterprise Quote/Order Id)                                                                                                                                                                                                                                                                                              |
| groupId     | Required                                         | Group ID.                                                                                                                                                                                                                                                                                                                                      |
| groupCartId | Required if corresponding cart record is present | Group Quote/Order Id.                                                                                                                                                                                                                                                                                                                          |
| groupJSON   | Required                                         | Pass the IDs of member to add to the group.`{"servicePoints":["a3R6g000000BAN3EAO", "a3R6g000000BAN4EAO"]}`                                                                                                                                                                                                                                    |
| filters     | Optional                                         | A SOQL condition added by the API to narrow query results. For custom CPQ Group Member Types in Custom Metadata, no context filter is applied automatically. You must include a filter (e.g., OpportunityId\_\_c:0060b00000vGbYbAAK) to limit results to the relevant Quote, Opportunity, or Account; otherwise, all records will be returned. |
| cartType    | Optional: Defaults to Quote                      | Quote or Order                                                                                                                                                                                                                                                                                                                                 |
| memberType  | Optional: Defaults to ServicePoint               | CPQ Group Member Type Name. For example: ServicePoint                                                                                                                                                                                                                                                                                          |

## Output Parameters

| Parameter | Description           |
| --------- | --------------------- |
| message   | In case of any error. |


## Example Input Data



```
{"groupId":"a4M0b000002CWMaEAO","groupCartId":"0Q00b000000znU2CAI","groupName":"South Group","parentId":"0060b00000vGbYbAAK","contextId":"0Q00b000000znTYCAY","groupJSON":{"servicePoints":["a3h0b00000CwSUFAA3","a3h0b00000CwSUGAA3"]},"memberType":"ServicePoint","OpportunityId\_\_c":"0060b00000vGbYbAAK","cartType":"Quote"}
```

## Example Output Data



```
{"error":"OK"}
```

