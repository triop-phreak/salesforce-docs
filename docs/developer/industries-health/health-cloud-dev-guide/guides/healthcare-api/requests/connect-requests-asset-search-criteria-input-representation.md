---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8141e1549e6c0a3b2dbfa37fc30b47860b88a6d678adca53b356c1f351c3f3e6
title: Asset Search Criteria Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-asset-search-criteria-input-representation.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-asset-search-criteria-input-representation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 213fc6cc1ca28f636a18bab8ad2cdf1b3724d3e6b694185f88b745e07e7d0863
products:
  - Health
---

# Asset Search Criteria Input

Criteria used to search for assets.

## JSON Example


```nolang
{
  "assetSearchCriteria": {
    "assetName": "MRI Scanner",
    "assetTypeIds": [
      "DI-001",
      "IM-005"
    ],
    "assetCategories": [
      "Diagnostic Imaging",
      "Large Equipment"
    ],
    "status": "Available",
    "productCode": "SIEMENS-MAGNETOM-S"
  }
}
```

## Properties

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`assetName`|String|The name of the asset.|Optional|
|`assetTypeIds`|Array of Strings|A list of IDs corresponding to the asset's types.|Optional|
|`assetCategories`|Array of Strings|A list of the names of the asset's categories.|Optional|
|`status`|String|The current status of the asset.|Optional|
|`productCode`|String|The product code associated with the asset.|Optional|

