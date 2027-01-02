---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6d8345e26248b37a35ae9a173608ea123e21de08530f3040b6840c31a766f21
title: Energy Attribute Certificate Credit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-energy-attribute-certificate-credit.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-energy-attribute-certificate-credit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4df8036e66acd64fc06786f8d52267682c67b88fe9ceb0ec0964abad7d00c910
products:
  - Net Zero
---

# Energy Attribute Certificate Credit

The Energy Attribute Certificate Credit object represents information about the energy attribute certificate credits related to energy attribute certificate purchase.

Here are the calculated fields:

-   **Credits Available (MWh) (CreditsAvailableInMwh)**

    **Input Fields**

    -   Credits Purchased (MWh) (CreditsPurchasedInMwh)
    -   Credits Allocated (MWh) (CreditsAllocatedInMwh)
    **Calculations**

    Credits Available (MWh) = Credits Purchased (MWh) - Credits Allocated (MWh)

-   **Total Spend (TotalCost)**

    **Input Fields**

    -   Credits Purchased (MWh) (CreditsPurchasedInMwh)
    -   Cost Per Unit (CostPerUnit)
    **Calculations**

    Total Spend = Credits Purchased (MWh) × Cost Per Unit


