---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b53db839ab3ff0a46c04a1c930762c8977c6a1a2e2add2807ebd15d1959cd2d
title: Sustainability Scorecard
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-calc-sustainability-scorecard.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-sustainability-scorecard.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8987974176764ea81b7dac5153b25c3f7cbaf8a1448c1f14b3d0a30cfd1cd5a0
products:
  - Net Zero
---

# Sustainability Scorecard

You can calculate the annual sustainability scorecard of third-party organizations whose data is used to calculate scope 3 emissions.

Here are the calculated fields:

-   **Total Spent Amount (CompanyAnnualExpenditure)**

    **Input Fields**

    -   Scope 3 Procurement Item (Scope3PcmtItem)

    -   Scope3PcmtItem.SpentAmount

    -   Scope3PcmtItem.Calculated Scope 3 Emissions (tCO2e) (CalculatedScope3EmssnInTco2e)

    -   Scope3PcmtItem.Sustainability Scorecard (SustainabilityScorecard)

    **Calculations**

    Total Spent Amount = Sum of all Scope3PcmtItem.Spent Amount associated with this scorecard.

    This value is calculated when you click Associate Items based on the Scope 3 Procurement Item.SpentAmount, Scope3PcmtItem.Calculated Scope 3 Emissions (tCO2e) and Scope3PcmtItem.Sustainability Scorecard lookup

-   **Annual Spend Based Scope 3 Emissions (CompanyAnnualExpenditureEmssn)**

    **Input Fields**

    -   Scope 3 Procurement Item (Scope3PcmtItem)
    -   Scope3PcmtItem.SpentAmount
    -   Scope3PcmtItem.Calculated Scope 3 Emissions (tCO2e) (CalculatedScope3EmssnInTco2e)
    -   Scope3PcmtItem.Sustainability Scorecard (SustainabilityScorecard)
    **Calculations**

    Total Spent Amount = Sum of all Scope3PcmtItem.Calculated Scope 3 Emissions (tCO2e) associated with this scorecard.

    This value is calculated when you click Associate Items based on the Scope 3 Procurement Item.SpentAmount, Scope3PcmtItem.Calculated Scope 3 Emissions (tCO2e) and Scope3PcmtItem.Sustainability Scorecard lookup

-   **Allocation Status (AllocationStatus)**

    **Calculations**

    If customer has allocated emissions using the allocate quick action

    Allocation Status = "Allocated"

    If customer has NOT allocated emissions using the allocate quick action / any changes(certain field) to scorecard

    Allocation Status = "Not Allocated"

    Also, anytime Annual Spend Based Scope 3 Emissions (CompanyAnnualExpenditureEmssn), Final Scorecard Emissions (FinalScorecardEmissions) change Allocation Status = Not Allocated

-   **Supplier Annual Revenue Emissions (SupplierAnnualRevenueEmissions)**

    **Input Fields**

    -   Supplier Annual Revenue (SupplierAnnualRevenue)
    -   Final Scorecard Emissions (FinalScorecardEmissions)
    -   Supplier-Provided Emissions Type (EmissionsAllocationType)
    -   Scopes to Include in Calculation (ScopestoIncludeinCalc)
    **Calculations**

    If Supplier-Provided Emissions Type = "Total Supplier Emissions"

    Supplier Annual Revenue Emissions = (Total Spent Amount / Supplier Annual Revenue ) \* (sum of relevant scopes based on the values selected in Scopes to Include in Calculation)

    else

    Supplier Annual Revenue Emissions = 0

-   **Percentage Based Emissions (PercentageBasedEmissions)**

    **Input Fields**

    -   Company Emissions Allocation Percentage (CompanyEmissionsAllocationPct)
    -   Supplier-Provided Emissions Type (EmissionsAllocationType)
    **Calculations**

    If Supplier-Provided Emissions Type = "Total Supplier Emissions"

    Percentage Based Emissions = CompanyEmissionsAllocationPct \* (sum of relevant scopes based on the values selected in Scopes to Include in Calculation)

    else

    Percentage Based Emissions = 0

-   **Supplier Provided Emissions (SupplierProvidedEmissions)**

    **Input Fields**

    -   Supplier-Provided Emissions Type (EmissionsAllocationType)
    -   Scopes to Include in Calculation (ScopestoIncludeinCalc)
    **Calculations**

    If Supplier-Provided Emissions Type = "Supplier-Allocated Emissions"

    Supplier Provided Emissions = sum of scopes based on values selected in Scopes to Include in Calculation

    Else

    Supplier Provided Emissions = 0

-   **Final Scorecard Emissions (FinalScorecardEmissions)**

    **Input Fields**

    -   Scope 3 Emissions Calculation Measure (Scope3EmssnCalculationMeasure)
    -   Annual Spend Based Scope 3 Emissions (CompanyAnnualExpenditureEmssn)
    -   Supplier Annual Revenue Emissions (SupplierAnnualRevenueEmissions)
    -   Percentage Based Emissions (PercentageBasedEmissions)
    -   Supplier Provided Emissions (SupplierProvidedEmissions)
    **Calculations**

    If Scope 3 Emissions Calculation Measure = "Spend Based"

    Final Scorecard Emissions=Annual Spend Based Scope 3 Emissions

    If Scope 3 Emissions Calculation Measure = "Revenue Based"

    Final Scorecard Emissions=Supplier Annual Revenue Emissions

    If Scope 3 Emissions Calculation Measure = "Percentage Based"

    Final Scorecard Emissions=Percentage Based Emissions

    If Scope 3 Emissions Calculation Measure = "Supplier Provided"

    Final Scorecard Emissions=Supplier Provided Emissions


