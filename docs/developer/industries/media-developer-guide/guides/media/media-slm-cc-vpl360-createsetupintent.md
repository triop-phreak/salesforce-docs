---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03d7893cc9c39b86af643f5f127198e468b22c93387b508007e6324854c7aeeb
title: VPL360_CreateSetupIntent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl360-createsetupintent.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-createsetupintent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be852792645b922052b66edb22d358bfc3bc962fe0f8a5484d60e30fc84a9dbf
products:
  - Media
---

# VPL360_CreateSetupIntent

This Integration Procedure creates a setup intent before payment confirmation is received.

## Sample Input


```nolang
{
	"UserId": "0054W00000CRwmKQAT"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|UserId|Required|

## Sample Output


```nolang
{
	"client_secret": "seti_PPGg0QYiFw6afa"
}

```

## Called By

-   Flows:


    -   Web shop: Create Setup Intent

-   Components:


    -   LWC: vplS360StripePaymentIntegration.js


## Calls

-   Data Mapper: VPL360-DRFetchStripeCustId

-   HTTP Action: SetupIntentCallout


