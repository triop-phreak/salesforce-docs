---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3a9fdd861f0de722ed4020060b515c09d8a461eb20059781215fe522280af70
title: updateExternalPricingStatus Method
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-updateexternalpricingstatus-method.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-updateexternalpricingstatus-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20e70aa2268acb13e02533aee2c9148ed2cce74918deab8f90991c64bf1b3ee6
products:
  - Industry Solutions
---
# updateExternalPricingStatus Method

Updates the external pricing status of a master quote.



## Class






## Input Parameters



| Parameter                                                                   | Required | Description                                              |
| --------------------------------------------------------------------------- | -------- | -------------------------------------------------------- |
| contextId                                                                   | Required | Parent cart ID (Master or Enterprise quote or order ID). |
| isAllGroupsValidatedAndPriced  | Optional | Boolean value.                                           |
| status                                                                      | Optional | External Pricing Status.                                 |

## Output Parameters

| Parameter | Description           |
| --------- | --------------------- |
| message   | In case of any error. |


## Example Input Data



```
{"contextId":"0063t00000tPCmM", "status": "Not ready"}
```

## Example Output Data



```
{"message": "Not ready: Invalid external pricing status."}
```
