---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eecb41dba3836618865ac6f7632890fb7c906bdc99561ce59eeba5b0c9b73eec
title: Run-time Catalog Snapshot Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/requests/connect-requests-runtime-catalog-snapshot-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-runtime-catalog-snapshot-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b4608cf8669129dacb7c0c31312e68e408139f7d9021b532af2f1d0adf5c3cd
products:
  - Revenue Cloud
---

# Run-time Catalog Snapshot Input

Input representation of the details of a run-time catalog snapshot for deployment.

**JSON Example**


```nolang
  "snapshot": {
    "activationType": "IMMEDIATE",
    "activationDate": "2024-05-06T05:12:59.000Z",
    "id": "1Avxx0000005DFe1AM"
  }
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`activationDate`|String|Activation date of the snapshot.|Optional|62.0|
|`activationType`|String|Activation type of the snapshot. Valid value is `IMMEDIATE`—Snapshot is activated immediately after a successful build.|Required|62.0|
|`id`|String|ID of the snapshot.|Required|62.0|

