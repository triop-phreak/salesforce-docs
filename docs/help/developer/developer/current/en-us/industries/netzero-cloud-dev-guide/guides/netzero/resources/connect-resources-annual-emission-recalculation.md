---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ed1549a88e35b61fdfda31d52bf0f8f6bcac083db95607e463ee170453e944a
title: Annual Emission Inventory Recalculation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/resources/connect-resources-annual-emission-recalculation.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-resources-annual-emission-recalculation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 840e4814da2eec94f6d7de4c33cc95ac36f6ad72c36bc412c18e7553e2338f07
products:
  - Net Zero
---

# Annual Emission Inventory Recalculation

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

[Annual Emissions Inventory Recalculation Output](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/responses/connect-responses-annual-emissions-inventory-recalculation.md)

### Response Example


```nolang

{ 
  "code"    : 0, 
  "message" : "The recalculation process is in progress and can take some time. Check back after some time." 
}

```

