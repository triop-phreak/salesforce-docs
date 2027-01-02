---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78d9cf7751373595302a014263dd5bd0b98eb5702ff9f1e173439a2345e8d61b
title: FetchAPIFromVPLMetadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-fetchapifromvplmetadata.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-fetchapifromvplmetadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e48935ca803e2a92ef9b1909f1d78719785aed7a867c88dfedb5b9b531f8a0df
products:
  - Media
---

# FetchAPIFromVPLMetadata

This Omnistudio Data Mapper fetches the Google API key value for validating an address.

## Sample Input


```nolang
{
    "metadataName": "Google_API_Public_Key"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|metadataName|Required|

## Sample Output


```nolang
{
  "Name": "Google_API_Public_Key",
  "ConfigValue": "<API Key Value> ",
  "Active": true
}

```

## Called By

-   Flows:


    -   Webshop: New User Onboarding

    -   SelfCare: Updating the primary address

-   Components:


    -   LWC: vplS360AccountSignup.js

    -   LWC: vplS360SearchAddress.js

    -   Integration Procedure: VPLS360_predictAddress


