---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 377444f544fa2fc12d3f53e09583a87124c8a37048f5869014848a055997b155
title: priceLineItems Method
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-pricelineitems-method.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-pricelineitems-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f00200536a38a4d120e9f22b013d5b9ed1382d60f32fb5d8aad9729ef8b7f85
products:
  - Industry Solutions
---
# priceLineItems Method

Responsible for pricing the line items.



## Class






## Input Parameters



| Parameter                | Required | Description       |
| ------------------------ | -------- | ----------------- |
| cartId                   | Required | Quote or Order ID |
| itemsToProcessSubsetList | Required | List of root IDs  |
| pricingPlan              | Optional | Pricing plan code |

## Output Parameters

| Parameter     | Description                                                     |
| ------------- | --------------------------------------------------------------- |
| statusMessage | Status message                                                  |
| pricingOutput | Map of error, error code, or errorResult (in case of any error) |
| errorCode     | Error code                                                      |
| error         | Error                                                           |

## Example Input Data



```
{"cartId":"801Hr000001t1s1IAA",
"itemsToProcessSubsetList":["a4o0b000000VN99AAG"]}

```

## Example Output Data



```
{"statusMessage":"Completed Successfully.","Failed":false,"pricingOutput":{"errorCode":"INVOKE-200","error":"OK"},"errorCode":"INVOKE-200","error":"OK"}
```

**important:** If no pricing plan code is provided, the system defaults to using `LINE_ITEM_PRICING_PLAN`, not the `DEFAULT_PRICING_PLAN`.
