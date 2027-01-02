---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97d95082bf8ab8511aed1622b85556db6be63e9f149a259e47d8ed1a0d608067
title: Energy Attribute Credit Distribution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-energy-attribute-certificate-distribution.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-energy-attribute-certificate-distribution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 348751a5b182e9613fdaab130744d1014c018647beaf8d29cdfec71b1193b505
products:
  - Net Zero
---

# Energy Attribute Credit Distribution

The Energy Attribute Credit Distribution object represents a junction between energy attribute credits and stationary asset energy use indicating the quantity of credits distributed for a specific energy use.

Here are the calculated fields:

-   **Energy Attribute Credits Allocation Cost (EnrgyAttrCrAllocCost)**

    **Input Fields**

    -   Energy Attribute Credits Allocated (EnrgyAttrCreditsAlloc)
    -   Energy Attribute Certificate Credit (EnergyAttrCertCredit)

        Cost Per Unit (CostPerUnit)

    **Calculations**

    Energy Attribute Credits Allocation Cost = Energy Attribute Credits Allocated × EnergyAttrCertCredit.Cost Per Unit


