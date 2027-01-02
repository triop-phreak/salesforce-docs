---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc72c8d8625d04bf9fc24fa56377de1d0286c330434c8384e8b7a94c21aba702
title: VPL360csr-DRFetchStripeCustId
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl360csr-drfetchstripecustid.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360csr-drfetchstripecustid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ea4b20d7c622c964b0030d801a0e5cac4c8007876ce80d7b23b83926a11b98c
products:
  - Media
---

# VPL360csr-DRFetchStripeCustId

This Omnistudio Data Mapper is used in the agent console to fetch the payment customer ID and email address for an account.

## Sample Input


```nolang
{
    "AccountId": "0014W00002BvJ4FQAV"
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|AccountId|Required|

## Sample Output


```nolang
{
  "AccountEmail": "demo@foxthree.com",
  "PaymentCustomerId": "cus_Iau7ATwaurvGum"
}
```

## Called By

-   Workflow: Self care Billing Card on Overview page


    -   LWC: VplS360SelfCareOverviewBillingCard.js

    -   LWC: VplS360SelfCareBillingDetails.js


        -   Integration Procedure: VPL360_getPaymentMethods

-   Workflow: Agent console Payment


    -   Omniscript: vpls360csr_BuyAddonsV3_English

    -   Omniscript: vpls360csr_ChangeBasePackage_English


        -   Integration Procedure: VPL360CSR_CreatePaymentIntentCSR

-   Workflow: Agent console Payment


    -   Omniscript: vpls360csr_BuyAddonsV3_English

    -   Omniscript: vpls360csr_ChangeBasePackage_English


        -   Integration Procedure: VPL360CSR_CreateSetupIntentCSR

-   Workflow: Agent console Payment


    -   Omniscript: vpls360csr_BuyAddonsV3_English

    -   Omniscript: vpls360csr_ChangeBasePackage_English


        -   Integration Procedure: VPL360CSR_getPaymentMethodsCSR

        -   Integration Procedure: VPL360CSR_CreatePaymentIntentBillingCSR

-   Workflow: Agent console Payment, Billing


    -   Integration Procedure: VPL360CSR_VIP_DetachcardFromCustomerCSR


