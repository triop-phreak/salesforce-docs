---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 335bd9cf29e0f5aec19acc5d1b552584c227d778b4f1cc28fa1eee32d56f6cb3
title: Digital Verification Input Fields Map
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-digital-verification-input-fields-map.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-digital-verification-input-fields-map.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa9f58f54076d486168f332d4a7dc00d5a3f3ec7197dd9ff8b96f8990763116f
products:
  - Life Sciences
---

# Digital Verification Input Fields Map

Input representation of the key-value pairs containing the fields to be updated for the digital verification.

## JSON example


```nolang
{
  "digitalVerificationInputFieldsMap": {
    "VerificationStatusCategory": "Completed",
    "Comment": "done successfully",
    "VerificationSite": "USA"
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`digital​Verification​InputFields​Map`|Map\<String, String>|Specifies the map holding the digital verification record details to be modified.|Required|60.0|

