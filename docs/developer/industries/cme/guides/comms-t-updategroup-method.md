---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f371cc9e01ebc77fe0feeab37e3fcea39e9b30d15b8552eb4a53ded8c355721
title: updateGroup Method
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-updategroup-method.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-updategroup-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df959d7ffdb5c1801e8f1a7f95a5f58c27b82efce5a4ee995797134a70577c4d
products:
  - Industry Solutions
---
# updateGroup Method

Updates the name and description of a group.



## Class






## Input Parameters



| Parameter        | Required                        | Description                                             |
| ---------------- | ------------------------------- | ------------------------------------------------------- |
| parentId         | Required                        | Opportunity ID.                                         |
| contextId        | Required                        | Parent cart ID (Master or Enterprise quote or order ID) |
| groupId          | Required                        | Group ID.                                               |
| groupName        | Required                        | New name of the group.                                  |
| groupDescription | Optional: Default value is null | New description of the group.                           |
| cartType         | Optional: Defaults to Quote     | Quote or order.                                         |

## Output Parameters

| Parameter | Description           |
| --------- | --------------------- |
| message   | In case of any error. |


## Example Input Data



```
{"groupName":"Group-1","groupDescription":"Group-one1","groupId":"a4M0b000002CWMLEA4","parentId":"0060b00000vGbYbAAK","contextId":"0Q00b000000znJ3CAI","cartType":"Quote"}
```

## Example Output Data



```
{"error":"OK"}
```

