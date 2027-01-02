---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 120d6b4bb423e7b56634fd361f092b8d13fca723ee75ba0d4d411a4e531ecfe0
title: Transform Extracted Data Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-transform-extracted-data-input.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-transform-extracted-data-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5099313d6e897fb78aef4a8d53da45414d736b15406ed05a2dfa285d2cbc68f
products:
  - Health
---

# Transform Extracted Data Input

The request payload containing stringified raw file data to align against target schemas.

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
|`templateIdentifier`|String|The ID or name tracking the active target processing template.|Required|
|`extractedData`|Object|The extraction model payload containing a copy of the raw extracted data string.|Required|

