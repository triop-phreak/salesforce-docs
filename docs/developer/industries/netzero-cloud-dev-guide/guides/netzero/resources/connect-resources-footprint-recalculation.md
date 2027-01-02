---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad347a3f2600bc716152407f78340e54d62e0d41760a9571981c25dad883e341
title: Carbon Footprint Recalculation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/resources/connect-resources-footprint-recalculation.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-resources-footprint-recalculation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f6b69ba37c6ee3983ea4a60f7c94b02ead8b725d4a87a53d2f2f689d594af53
products:
  - Net Zero
---

# Carbon Footprint Recalculation

Recalculate a record whenever you update data, such as emission factors.

## Resource


```nolang
/connect/sustainability/footprint-calculation/recalculate/${recordId}
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/xx.x/connect/sustainability/footprint-calculation/recalculate/4sbT10000004CCRIA2
```

## Available Version

54.0

## Requires Chatter

No

## HTTP Methods

POST

## Response Body for POST

[Carbon Footprint Recalculation Output](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/responses/connect-responses-sustainability-footprint-calculation.md)

### Response Example


```nolang

{ 
  "code"    : 0, 
  "message" : "The recalculation process is in progress and can take some time. Check back after some time." 
}

```

