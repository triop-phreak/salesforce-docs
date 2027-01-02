---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 228776cd0266f7359a7331f34637f39244e052b26091b5cf64e91de4e85d982f
title: cloneMasterCart Method
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-clonemastercart-method.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-clonemastercart-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fc64ddb8532d23d18447da28ca7f9fa949c0f9d0e9375fe9c9f06b1108bd023
products:
  - Industry Solutions
---
# cloneMasterCart Method

Clones an existing master quote or order. It copies all groups and their members. It doesn’t copy Sub Quote/Order.



## Class






## Input Parameters



| Parameter     | Required | Description                                                                                    |
| ------------- | -------- | ---------------------------------------------------------------------------------------------- |
| parentId      |          | Opportunity ID.                                                                                |
| masterQuoteId |          | Master quote or order ID (the ID of the record that need to be cloned).                        |
| name          |          | Name of the cloned master quote or order. Name shouldn’t be duplicated within the opportunity. |

## Output Parameters

| Parameter    | Description                                |
| ------------ | ------------------------------------------ |
| masterCartId | Master quote or order ID of cloned record. |
| message      | In case of any error.                      |

## Example Input Data



```
{"parentId":"0064x000002RPeOAAW","masterQuoteId":"0Q04x000000gUjNCAU","name":"Clone - M-2","cartType":"Quote"}
```

## Example Output Data



```
{"masterCartId":"0Q04x000000gZbWCAU","error":"OK"}
```
