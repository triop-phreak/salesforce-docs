---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6fcee2015530776b5f0e692810a014596203fd95b300e07e6be2daeab834fd6b
title: Carbon Credit Distribution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-carbon-credit-distribution.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-carbon-credit-distribution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50b01f6474b71c79794ea04fe14af2ff087686bf22f9609cc0bd225b8b55a4c3
products:
  - Net Zero
---

# Carbon Credit Distribution

The Carbon Credit Distribution object represents a junction between the sustainability credit and carbon credit allocation objects. To offset emissions for carbon credit allocation items, specify the emissions activity on this junction object.

Here are the calculated fields:

-   **Total Carbon Credits Allocation Cost (TotalCrbnCrAllocCost)**

    **Input Fields**

    -   Total Carbon Credits Allocated (tCO2e) (TotalCrbnCrAllocInTco2e)
    -   SustainabilityCredit.Cost Per Unit (CostPerUnit)
    **Calculations**

    Total Carbon Credits Allocation Cost = Total Carbon Credits Allocated (tCO2e) × SustainabilityCredit.Cost Per Unit


