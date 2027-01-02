---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6795352fdca9aab60b61bd1fc5de3c41219a578642c0f95fca06110dc2c18f6
title: DRGetchStripePublicKey
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-drgetchstripepublickey.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-drgetchstripepublickey.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45db6239f599919549a5a1b686043a018cc25d11fa9b37c320412f9efd7c8f58
products:
  - Media
---

# DRGetchStripePublicKey

This Omnistudio Data Mapper fetches the Stripe public key value for the payment flow.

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
  "isActive": true,
  "Value": "sk_test_XXXXXXXXX123456",
  "Label": "Stripe Public Key"
}

```

## Called By

-   Workflow: Payment LWC


    -   Omniscript: vpls360csr_BuyAddonsV3_English


        -   Integration Procedure: VPL360_getStripePublicKey


