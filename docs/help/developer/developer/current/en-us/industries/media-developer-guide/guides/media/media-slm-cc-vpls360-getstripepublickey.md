---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c17172cde472abf5a9eb74b72b08bea010a3a709e9ffe2316a636bd02ea7f47
title: VPLS360_getStripePublicKey
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpls360-getstripepublickey.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360-getstripepublickey.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c0afc93818ee4143a104d5526ca7744c2f98ddbe6493f42b77a9c8f7b1c2477
products:
  - Media
---

# VPLS360_getStripePublicKey

This Integration Procedure gets the Stripe public key to be used in the Lightning Web Components (LWC).

## Sample Input


```nolang
{
    "type": "Stripe_Public_Key"
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|type|Required|

## Sample Output


```nolang
{
    "Label": "Stripe Public Key",
    "Value": "pk_test_*****",
    "isActive": true
}
```

## Called By

-   Flows:


    -   Web shop : Payment LWC

    -   Self care : Payment LWC


## Calls

-   Data Mapper: DRGetchStripePublicKey


