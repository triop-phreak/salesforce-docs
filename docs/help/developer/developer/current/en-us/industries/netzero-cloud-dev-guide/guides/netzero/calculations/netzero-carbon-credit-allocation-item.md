---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67e2b13e36ad92648fd87c59d6e865d434c25d9507d0c6f4705485612f683437
title: Carbon Credit Allocation Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-carbon-credit-allocation-item.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-carbon-credit-allocation-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 227e759df5ba1bdc101f174b8b9982eb12b48668e6c74ab7e215bf742b848554
products:
  - Net Zero
---

# Carbon Credit Allocation Item

The Carbon Credit Allocation Item object represents information about carbon credit allocation and emissions related to each emissions activity.

Here are the calculated fields:

-   **Total Emissions (tCO2e) (TotalEmssnInTco2e)**

    **Input Fields**

    -   AnnualEmssnInventory.Total Emissions (tCO2e) (TotalEmissions)
    **Calculations**

    Total Emissions (tCO2e) = AnnualEmssnInventory.Total Emissions (tCO2e) mapped to the emissions activity

-   **Total Carbon Credits Allocated (tCO2e) (TotalCrbnCrAllocInTco2e)**

    **Input Fields**

    -   CrbnCreditDistribution.Total Carbon Credits Allocated (tCO2e) (TotalCrbnCrAllocInTco2e)
    **Calculations**

    Total Carbon Credits Allocated (tCO2e) = Sum of CrbnCreditDistribution.Total Carbon Credits Allocated (tCO2e) for associated emissions activity

-   **Net Emissions (tCO2e) (NetEmssnInTco2e)**

    **Input Fields**

    -   Total Emissions (tCO2e) (TotalEmssnInTco2e)
    -   Total Carbon Credits Allocated (tCO2e) (TotalCrbnCrAllocInTco2e)
    **Calculations**

    Net Emissions (tCO2e) = Total Emissions (tCO2e) - Total Carbon Credits Allocated (tCO2e)


