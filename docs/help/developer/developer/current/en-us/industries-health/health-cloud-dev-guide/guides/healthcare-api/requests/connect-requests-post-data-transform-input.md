---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33b7015f5ec3212fab8aac5a968b5b260ecb1fab37c11b79895e6ce6dd0c1895
title: Post Transform Data Processing Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-post-data-transform-input.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-post-data-transform-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e911ae69604c009cbb946399d8ea5fdab878e9ce02e68c1747016eb9b8874c0
products:
  - Health
---

# Post Transform Data Processing Input

The validation request properties matching the initial structural outputs derived during mapping transformations.

## JSON example


```nolang
{
  "templateIdentifier": "a1x5g000000ABC123",
  "extractedData": {
    "version": "V1",
    "data": "{\"Invoice\":[{\"referenceId\":\"INV_1\",\"InvoiceNumber\":{\"value\":\"INV-001\",\"confidenceScore\":0.95}}]}",
    "errors": null
  }

```

## Properties

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`templateIdentifier`|String|The tracked processing identification lookup string.|Required|
|`extractedData`|Object|Extracted data in ExtractServiceOutputModel format.|Required|

