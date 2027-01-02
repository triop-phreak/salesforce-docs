---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3f9cba1afde528fe69ccf1e26fec86d6263b1f666abdd0a2c204a7bf1a09f47
title: Waste Disposal Emissions Factor Set Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-calc-waste-disp-emssn-fact-set-item.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-waste-disp-emssn-fact-set-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6fe30cce2465af11e51e4863bddc7fe5555788ee2c253415621778557c116493
products:
  - Net Zero
---

# Waste Disposal Emissions Factor Set Item

The Waste Disposal Emissions Factor Set Item object represents the individual emissions factors for scope 3 waste handling based on the waste type and disposal type.

For information about converting the values from one unit of measure to another compatible unit of measure, see [Conversion Factors](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-conversion-factors.md).

Here are the calculated fields:

-   **Emissions Factor Value (tCO2e/Tonne Waste Material) (EmssnFctrTco2eTonneWstMtrl)**

    **Input Fields**

    -   Emissions Factor Value (EmissionsFactorValue)

    -   Emissions Factor Value Unit (EmissionsFactorValueUnit)

    **Calculations**

    EmssnFctrTco2eTonneWstMtrl = EmissionsFactorValue × Conversion constant


