---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b21020f5c5ac8bcb0efb5fd186364592f11608fd2c13684d63bd66dcb5143103
title: Carbon Credit Allocation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-carbon-credit-allocation.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-carbon-credit-allocation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0558544eb630122273088e726e7d0a71728bed63833742d3dc6115dff1b09e9
products:
  - Net Zero
---

# Carbon Credit Allocation

The Carbon Credit Allocation object represents information about how the carbon credits are allocated by an organization to offset their emissions.

Here are the calculated fields:

-   **Scope 1 Carbon Credit Allocation (tCO2e) (Scp1CrbnCrAllocInTco2e)**

    **Input Fields**

    -   CrbnCreditAllocItem.Total Carbon Credits Allocated (tCO2e) (TotalCrbnCrAllocInTco2e)
    **Calculations**

    Scope 1 Carbon Credit Allocation (tCO2e) = Sum of CrbnCreditAllocItem.Total Carbon Credits Allocated (tCO2e) for all scope 1 emissions activities

-   **Scope 2 Carbon Credit Allocation (tCO2e) (Scp2CrbnCrAllocInTco2e)**

    **Input Fields**

    -   CrbnCreditAllocItem.Total Carbon Credits Allocated (tCO2e) (TotalCrbnCrAllocInTco2e)
    **Calculations**

    Scope 2 Carbon Credit Allocation (tCO2e) = Sum of CrbnCreditAllocItem.Total Carbon Credits Allocated (tCO2e) for all scope 2 emissions activities

-   **Scope 3 Carbon Credit Allocation (tCO2e) (Scp3CrbnCrAllocInTco2e)**

    **Input Fields**

    -   CrbnCreditAllocItem.Total Carbon Credits Allocated (tCO2e) (TotalCrbnCrAllocInTco2e)
    **Calculations**

    Scope 3 Carbon Credit Allocation (tCO2e) = Sum of CrbnCreditAllocItem.Total Carbon Credits Allocated (tCO2e) for all scope 3 emissions activities

-   **Net Scope 1 Emissions (tCO2e) (NetScope1EmssnInTco2e)**

    **Input Fields**

    -   Scope 1 Carbon Credit Allocation (tCO2e) (Scp1CrbnCrAllocInTco2e)
    -   Total Scope 1 Emissions (tCO2e) (TotalScope1EmssnInTco2e)
    **Calculations**

    Net Scope 1 Emissions (tCO2e) = Total Scope 1 Emissions (tCO2e) - Scope 1 Carbon Credit Allocation (tCO2e)

-   **Net Scope 2 Emissions (tCO2e) (NetScope2EmssnInTco2e)**

    **Input Fields**

    -   Scope 2 Carbon Credit Allocation (tCO2e) (Scp2CrbnCrAllocInTco2e)
    -   Total Scope 2 Emissions (tCO2e) (TotalScope2EmssnInTco2e)
    **Calculations**

    Net Scope 2 Emissions (tCO2e)= Total Scope 2 Emissions (tCO2e) - Scope 2 Carbon Credit Allocation (tCO2e)

-   **Net Scope 3 Emissions (tCO2e) (NetScope3EmssnInTco2e)**

    **Input Fields**

    -   Scope 3 Carbon Credit Allocation (tCO2e) (Scp3CrbnCrAllocInTco2e)
    -   Total Scope 3 Emissions (tCO2e) (TotalScope3EmssnInTco2e)
    **Calculations**

    Net Scope 3 Emissions (tCO2e) = Total Scope 3 Emissions (tCO2e) - Scope 3 Carbon Credit Allocation (tCO2e)

-   **Total Carbon Credits Allocated (tCO2e) (TotalCrbnCrAllocInTco2e)**

    **Input Fields**

    -   Scope 1 Carbon Credit Allocation (tCO2e) (Scp1CrbnCrAllocInTco2e)
    -   Scope 2 Carbon Credit Allocation (tCO2e) (Scp2CrbnCrAllocInTco2e)
    -   Scope 3 Carbon Credit Allocation (tCO2e) (Scp3CrbnCrAllocInTco2e)
    **Calculations**

    Total Allocated Carbon Credits (tCO2e): calculated field → Scope 1 Carbon Credit Allocation (tCO2e) + Scope 2 Carbon Credit Allocation (tCO2e) + Scope 3 Carbon Credit Allocation (tCO2e)

-   **Net Emissions (tCO2e) (NetEmissionsInTco2e)**

    **Input Fields**

    -   Total Emissions (tCO2e) (TotalEmssnInTco2e)
    -   Total Carbon Credits Allocated (tCO2e) (TotalCrbnCrAllocInTco2e)
    **Calculations**

    Net Emissions (tCO2e) = Total Emissions (tCO2e) - Total Carbon Credits Allocated (tCO2e)

-   **Allocated Carbon Credits Cost (AllocatedCarbonCrCost)**

    **Input Fields**

    -   CrbnCreditDistribution.Total Carbon Credits Allocation Cost (TotalCrbnCrAllocCost)
    **Calculations**

    Allocated Carbon Credits Cost=Sum of CrbnCreditDistribution.Total Carbon Credits Allocation Cost


-   **[Carbon Credit Allocation Item](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-carbon-credit-allocation-item.md)**  


    The Carbon Credit Allocation Item object represents information about carbon credit allocation and emissions related to each emissions activity.


