---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 159b17e7d135a42e4c211b61fd6dd3f69bce5bcdffaaea060d1088e6c35d661d
title: Recalculate Building Energy Intensity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/resources/connect-resource-bei-recalculation.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-resource-bei-recalculation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07190ddbc0639f5461b0e767573c0952531142efff4cda898698121f14bfbd53
products:
  - Net Zero
---

# Recalculate Building Energy Intensity

Recalculate the building energy intensity (BEI) based on filters such as fuel type, building type, and geolocation.

## Resource


```nolang
/connect/sustainability/bei/recalculate/${recordId}
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/vXX.X​/connect/sustainability/bei/recalculate/${RECORD_ID}
```

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

POST

## Response Body for POST

[Building Energy Intensity Output](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/responses/connect-responses-sustainability-bei-calculation.md)

