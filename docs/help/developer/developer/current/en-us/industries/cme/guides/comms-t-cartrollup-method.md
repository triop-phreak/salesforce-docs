---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4770cae86ad21b5367f284431e3f8819637dba6a375b1bca3c292f87e392be56
title: cartRollup Method
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-cartrollup-method.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-cartrollup-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06254b8c2ea17643a615f07c99709deafd8aa25e42c7aa9f777107e3a9b5aba8
products:
  - Industry Solutions
---
# cartRollup Method

Responsible for cart rollups.



## Class






## Input Parameters



| Parameter   | Required | Description       |
| ----------- | -------- | ----------------- |
| cartId      | Required | Quote or Order ID |
| pricingPlan | Optional | Pricing plan code |

## Output Parameters

| Parameter     | Description                                                     |
| ------------- | --------------------------------------------------------------- |
| statusMessage | Status message                                                  |
| pricingOutput | Map of error, error code, or errorResult (in case of any error) |
| errorCode     | Error code                                                      |
| error         | Error                                                           |

## Example Input Data



```
{"cartId":"801Hr000001t1s1IAA"}
```

## Example Output Data



```
{"statusMessage":"Completed Successfully.","Failed":false,"pricingOutput":{"errorCode":"INVOKE-200","error":"OK"},"errorCode":"INVOKE-200","error":"OK"}
```
