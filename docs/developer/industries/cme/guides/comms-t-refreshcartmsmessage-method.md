---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1029f1b92450bb00f5eeefc1c13fd8ce45b0750517d4c59a995c28d5ce875188
title: refreshCartMSMessage Method
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-refreshcartmsmessage-method.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-refreshcartmsmessage-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: deb920ce76cabd8dbbff0127cc2c0bf9017cfb8828cdab7ebdfd56ca56d0e2a3
products:
  - Industry Solutions
---
# refreshCartMSMessage Method

Regenerates all the messages of a group cart.



## Class






## Input Parameters



| Parameter | Required                   | Description                                                                                                                            |
| --------- | -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| cartId    | Required                   | Any cart, usually a group cart.                                                                                                        |
| validate  | Optional: Defaults to true | True: It executes validation for a given cart ID and updates the multi service messages. False: It updates the multi service messages. |

## Output Parameters

JSON that contains action refreshGroupMSMessage. For more details, see the sample output.

## Input Data



```
{"cartId":"0Q05g000000x5f3CAA"}
```

## Output Data



```
{"totalSize":0,"actions":{"refreshgroupmsmessage":{"rest":{"params":{},"method":null,"link":null},"remote":{"params":{"methodName":"refreshGroupMSMessage","groupId":"a3W5g000000LNyxEAG"}},"client":{"params":{}}}}}
```
