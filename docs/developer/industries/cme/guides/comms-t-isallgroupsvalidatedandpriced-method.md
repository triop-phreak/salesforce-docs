---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b489e49b537b251bed26fbb0fca182c99f50ad69bf57b40d21a3ee20e1d8095a
title: isAllGroupsValidatedAndPriced Method
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-isallgroupsvalidatedandpriced-method.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-isallgroupsvalidatedandpriced-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3fc83ac4172252e297f68efafbb47e727bd40ca0fd9b06ec5cb7b3d7ea722521
products:
  - Industry Solutions
---
# isAllGroupsValidatedAndPriced Method

Checks if all groups are validated and priced successfully. This runs validate VIP.



## Class






## Input Parameters



| Parameter | Required | Description                                             |
| --------- | -------- | ------------------------------------------------------- |
| contextId | Required | Parent cart ID (Master or Enterprise quote or order ID) |

## Output Parameters

| Parameter                     | Description           |
| ----------------------------- | --------------------- |
| isAllGroupsValidatedAndPriced | Boolean value         |
| message                       | In case of any error. |

## Example Input Data



```
{"contextId":"0063t00000tPCmM"}
```

## Example Output Data



```
{"isAllGroupsValidatedAndPriced": true}
```
