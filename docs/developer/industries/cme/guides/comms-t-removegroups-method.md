---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 701e429b4ce50a11ef2828aa8063953e4bcf022018c465d2529ef9f5dc4afe23
title: removeGroups Method
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-removegroups-method.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-removegroups-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4773df8b36288bd4d7c5f08296a2bfbd9d0490a964d5ababe19147bde3d77e5a
products:
  - Industry Solutions
---
# removeGroups Method

Deletes a list of groups and their members.



## Class






## Input Parameters



| Parameter | Required                    | Description                                              |
| --------- | --------------------------- | -------------------------------------------------------- |
| contextId | Required                    | Parent cart ID (Master or Enterprise quote or order ID). |
| groupIds  | Required                    | List of group IDs to be deleted.                         |
| cartType  | Optional, defaults to Quote | Quote or order.                                          |

## Output Parameters

| Parameter | Description           |
| --------- | --------------------- |
| message   | In case of any error. |


## Example Input Data



```
{"contextId":"0Q00b000000znTYCAY","groupIds":["a4M0b000002CWMGEA4"],"cartType":"Quote"}
```

## Example Output Data



```
{"error":"OK"}
```

