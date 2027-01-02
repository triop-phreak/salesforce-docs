---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea712bf91f6f2c64c8f501f25143e29e6beb5bfdab968dbea04f7083e9bb27cd
title: priceCart Method
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-pricecart-method.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-pricecart-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7cd9c410b07ede9efb2ae14e47c480677836175d4af9963767105bb50b239b9b
products:
  - Industry Solutions
---
# priceCart Method

Runs Industries CPQ pricing API on sub quotes.



## Class






## Input Parameters



| Parameter | Required | Description |
| --------- | -------- | ----------- |
| Id        | Required | Cart ID.    |

## Output Parameters

| Parameter     | Description                                                 |
| ------------- | ----------------------------------------------------------- |
| pricingResult | Returns Map\<Id, Boolean> object (cartId and boolean value) |
| message       | In case of any error.                                       |

## Example Input Data



```
{"Id":"0063t00000tPCmM"}
```

## Example Output Data



```
{"pricingResult": {"0063t00000tPCmM": true}}
```
