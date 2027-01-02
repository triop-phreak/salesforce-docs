---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dab365d46777dd25c4a95af9e7d45edfb4c6184767fe0dcf5d58931690438045
title: Sustainability Credit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-sustainability-credit.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-sustainability-credit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e030a9feeaad6863e87195ee797e01279b09b5525ed11561ae4d87b6bd225418
products:
  - Net Zero
---

# Sustainability Credit

The Sustainability Credit object represents information about the sustainability credits that are a part of a sustainability purchase. Sustainability credits can be one of a variety of instruments used in proving positive environmental benefits, such as carbon credits, renewable energy certificates, and so on.

Here are the calculated fields:

-   **Credits Allocated (CreditsAllocated)**

    **Input Fields**

    -   CrbnCreditDistribution.Total Carbon Credits Allocated (tCO2e) (TotalCrbnCrAllocInTco2e)
    **Calculations**

    Credits Allocated = Sum of CrbnCreditDistribution.Total Carbon Credits Allocated (tCO2e)

-   **Credits Available (CreditsAvailable)**

    **Input Fields**

    -   Credits Purchased (CreditsPurchased)
    -   Credits Allocated (CreditsAllocated)
    **Calculations**

    Credits Available = Credits Purchased - Credits Allocated

-   **Total Spend (TotalCost)**

    **Input Fields**

    -   Credits Purchased (CreditsPurchased)
    -   Cost Per Unit (CostPerUnit)
    **Calculations**

    Total Spend = Credits Purchased × Cost Per Unit


