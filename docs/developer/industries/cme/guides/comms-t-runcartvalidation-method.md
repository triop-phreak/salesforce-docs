---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e9ff8d32960142c28aae734b4d818cdb2891e1496771b483325c2023da62dee
title: runCartValidation Method
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-runcartvalidation-method.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-runcartvalidation-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e98000473d918eff12796b931b8d9de76501ce82d946b4d1248078b5137065e9
products:
  - Industry Solutions
---
# runCartValidation Method

Runs the Industries CPQ Validate API on a sub quote.



## Class






## Input Parameters



| Parameter | Required | Description            |
| --------- | -------- | ---------------------- |
| Id        | Required | Sub quote or order ID. |

## Output Parameters

| Parameter        | Description                                |
| ---------------- | ------------------------------------------ |
| validationResult | A map of id and boolean. Map\<ID, Boolean> |
| message          | In case of any error.                      |

## Example Input Data



```
{"Id":"0Q06g000000IRwGCAW","name":"Proposal -10","parentId":"0066g000022k7AhAAI"}
```

## Example Output Data



```
{"masterQuoteId":"0Q06g000000IRwLCAW","error":"OK"}
```
