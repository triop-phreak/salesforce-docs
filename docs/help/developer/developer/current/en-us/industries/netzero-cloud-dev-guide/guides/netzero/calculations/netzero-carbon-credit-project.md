---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f78d845a56218f328344a4eda1a984381f3dfb4a45e551ee9664210710651dcf
title: Carbon Credit Project
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-carbon-credit-project.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-carbon-credit-project.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98e4a9993f98b35ec7a45f3954c2dfa99182d64eb44f95f0310b618c387ca8a6
products:
  - Net Zero
---

# Carbon Credit Project

The Carbon Credit Project object represents information about the environmental project that generates carbon credits by removing greenhouse gases or preventing a certain quantity of greenhouse gases from being released.

Here are the calculated fields:

-   **Total Carbon Credit Allocated (tCO2e) ​​(TotalCrbnCrAllocInTco2e)**

    **Input Fields**

    -   SustainabilityCredit.Credits Allocated (CreditsAllocated)
    **Calculations**

    Total Carbon Credit Allocated (tCO2e) = Sum of SustainabilityCredit.Credits Allocated for the associated Carbon Credit Project.

-   **Total Carbon Credit Purchased (tCO2e) (TotalCrbnCrPurchInTco2e)**

    **Input Fields**

    -   SustainabilityCredit.Credits Purchased (CreditsPurchased)
    **Calculations**

    Total Carbon Credit Purchased (tCO2e) = Sum of SustainabilityCredit.Credits Purchased for the associated Carbon Credit Project.

-   **Total Spend (TotalSpend)**

    **Input Fields**

    -   SustainabilityCredit.Total Spend (TotalCost)
    **Calculations**

    Total Spend = Sum of SustainabilityCredit.Total Spend for the associated Carbon Credit Project.

-   **Total Carbon Credit Available (tCO2e) (TotalCrbnCrAvlInTco2e)**

    **Input Fields**

    -   Total Carbon Credit Purchased (tCO2e) (TotalCrbnCrPurchInTco2e)
    -   Total Carbon Credit Allocated (tCO2e) ​​(TotalCrbnCrAllocInTco2e)
    **Calculations**

    Total Carbon Credit Available (tCO2e) = Total Carbon Credits Purchased (tCO2e) - Total Carbon Credits Allocated (tCO2e)


