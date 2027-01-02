---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e5cb49e7ca974d4f3ebb6b11b022818aec9e3f1665498b5d7f26873baf91937
title: VPL360-DRFetchStripeCustId
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/comms-t-vpl360-drfetchstripecustid.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-drfetchstripecustid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6f535231077ed1e8d3af621d869baeb2bfc4b5688b92bf2d5b95b8c30cc4bc8
products:
  - Media
---

# VPL360-DRFetchStripeCustId

This Omnistudio Data Mapper is used to fetch the payment customer ID using the user ID as input.

## Sample Input


```nolang
{
    "UserId": "0054W00000CSOYUQA5"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|UserId|Required|

## Sample Output


```nolang
{
  "PaymentCustomerId": "cus_IXlzqDEBvtmuq4",
  "Email": "abc@test.com",
  "AccountId": "0014W00002AGmzOQAT"
}

```

## Called By

-   Workflow: Selfcare Billing Card on Oveview Page


    -   LWC: VplS360SelfCareOverviewBillingCard.js


        -   LWC: VplS360SelfCareBillingDetails.js


            -   Integration Procedure: VPL360_getPaymentMethods

-   Workflow: Agent Console Payment


    -   OmniScript: vpls360csr_BuyAddonsV3_English


        -   OmniScript: vpls360csr_ChangeBasePackage_English


            -   Integration Procedure: VPL360CSR_CreatePaymentIntentCSR

-   Workflow: Agent Console Payment


    -   OmniScript: vpls360csr_BuyAddonsV3_English


        -   OmniScript: vpls360csr_ChangeBasePackage_English


            -   Integration Procedure: VPL360CSR_CreateSetupIntentCSR

-   Workflow: Agent Console Payment


    -   OmniScript: vpls360csr_BuyAddonsV3_English


        -   OmniScript: vpls360csr_ChangeBasePackage_English


            -   Integration Procedure: VPL360CSR_getPaymentMethodsCSR


                -   Integration Procedure: VPL360CSR_CreatePaymentIntentBillingCSR

-   Workflow: Agent Console Payment and Billing


    -   Integration Procedure: VPL360CSR_VIP_DetachcardFromCustomerCSR


