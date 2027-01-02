---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fea037592c14be3c99abc8c37529ea0612b51eefacb00892b1f71470aa136db3
title: Data Mapping Object Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-data-mapping-object-input.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-data-mapping-object-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7ba652d0451d64fc0c88d663b514d2335a412ca0ae0da9dc9b3933929a033a4
products:
  - Public Sector
---

# Data Mapping Object Input

Specifies additional fields to retrieve for a given DMO.

## JSON Example


```nolang
{
  "taxYear": 2025,
  "views": ["filing"],
  "dataMappingObjects": {
    "TaxFilingDmo": { "fields": ["IsAmended", "FilingMethodType"] },
    "TaxFilingLineItemDmo": { "fields": ["ParentLineItemId"] },
    "TaxFilingParticipantDmo": { "fields": ["IsDisabled", "IsJointFiler"] }
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`fields`|String[]|List of additional field names to include in response (additive to defaults)| |68.0|

