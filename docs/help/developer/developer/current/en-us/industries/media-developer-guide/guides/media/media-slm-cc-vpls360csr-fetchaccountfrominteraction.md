---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1120b96e3cbd450fce2496ebb91442e783eb62cb71a21dca79eccfe4941d66d8
title: vpls360Csr-FetchAccountFromInteraction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpls360csr-fetchaccountfrominteraction.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-fetchaccountfrominteraction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b95d6e4fd49f85d17a32c2080bb35958160021f5cc01b7a4677a9740d679c661
products:
  - Media
---

# vpls360Csr-FetchAccountFromInteraction

This Omnistudio Data Mapper is used in the agent console to fetch the account ID from the customer interaction.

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
  "AccountId": "0014W00002BvqD1QAJ"
}
```

## Called By

-   Workflow: Agent console; Subscription Page, tab


    -   Omniscript: vpls360csr_BuyAddonsV3_English


        -   Integration Procedure: vpls360Csr_FetchAssets

-   Workflow: Agent console Change Base Package


    -   Omniscript: vpls360csrChangeBasePackage


        -   Integration Procedure: VPL360_CSRBasePackageChange

-   Workflow: Agent Console Payment


    -   Omniscript: vpls360csr_BuyAddonsV3_English

    -   Omniscript: vpls360csr_ChangeBasePackage_English


        -   Integration Procedure: VPL360CSR_CreateSetupIntentCSR

        -   Integration Procedure: VPL360CSR_getPaymentMethodsCSR

        -   Integration Procedure:

            VPL360CSR_CreatePaymentIntentBillingCSR

-   Workflow: Agent console, Billing


    -   Integration Procedure: VPL360CSR_VIP_DetachcardFromCustomerCSR

-   Workflow: Agent console, Subscription page


    -   Integration Procedure: vpls360Csr_AssetFetchForCustomer


