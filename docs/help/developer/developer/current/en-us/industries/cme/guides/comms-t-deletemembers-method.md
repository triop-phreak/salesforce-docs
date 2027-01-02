---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c728f82cff3d38a411f9f30e89d4bc5212a1b3af97bdf8e82ec8e6e260a2dac4
title: deleteMembers Method
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-deletemembers-method.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-deletemembers-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94a4de44e46ff52e6a6998be22bcd5c5feae0484c24d79018b518eae1949ca8e
products:
  - Industry Solutions
---
# deleteMembers Method

Deletes the selected members from one or multiple groups.



## Class






## Input Parameters



| Parameter  | Required                    | Description                                                                                     |
| ---------- | --------------------------- | ----------------------------------------------------------------------------------------------- |
| parentId   | Required                    | Opportunity ID.                                                                                 |
| contextId  | Required                    | Parent cart ID (Master or Enterprise Quote or Order ID)                                         |
| memberType | Required                    | CPQ Group Member Type Name. For example: ServicePoint.                                          |
| cartType   | Optional: Defaults to Quote | Quote or Order                                                                                  |
| memberIds  | Required                    | List of Member IDs to delete. These members can belong to different groups of this parent cart. |

## Output Parameters

| Parameter | Description           |
| --------- | --------------------- |
| message   | In case of any error. |


## Example Input Data



```
{"memberIds":["a4o0b000000VN99AAG","a4o0b000000VN9DAAW"],"memberType":"ServicePoint","parentId":"0060b00000vGbYbAAK","contextId":"0Q00b000000znTYCAY","cartType":"Quote"}
```

## Example Output Data



```
{"error":"OK"}
```

