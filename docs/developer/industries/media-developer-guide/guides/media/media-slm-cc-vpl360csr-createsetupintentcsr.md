---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ace2f03bf0518ae9c33ee06ff0bbd75b3d1e615a1653598853a07a42fa38e41
title: VPL360CSR_CreateSetupIntentCSR
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl360csr-createsetupintentcsr.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360csr-createsetupintentcsr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd91ad203f8906268b2b9ffe12ff8a3c9fd730ec52adba2147030f454d60aaab
products:
  - Media
---



# VPL360CSR_CreateSetupIntentCSR

This Integration Procedure creates setup intent before confirming payment.

## Sample Input


```nolang
{
    "ContextId": "a1S4W000006A1ZyUAK"
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|ContextId|Required|


## Sample Output


```nolang
{
   "client_secret": "seti_1I139VKOGFB3U5JQnpWBcgZi_secret_IcHiryRJKysgCyPlDYWYHHJhXr64XQ8"
}

```

## Called By

-   Flows


    -   Agent console: Payment

-   Components:


    -   Omniscript: vpls360csr_BuyAddonsV3_English

    -   Omniscript: vpls360csr_ChangeBasePackage_English


## Calls

-   Data Mapper: vpls360Csr-FetchAccountFromInteraction

-   Data Mapper: VPL360csr-DRFetchStripeCustId

-   HTTP Action: SetupIntentCallout


