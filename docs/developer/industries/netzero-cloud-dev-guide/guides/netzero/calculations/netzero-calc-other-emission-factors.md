---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 657d7785f9c65082442acc2437f668d004023b96243ce13ac5d8cdb8a5d57148
title: Other Emissions Factor Set
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-calc-other-emission-factors.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-other-emission-factors.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e9a9f1504e971aedf1a661798b00413b4bc64f7808b13412e41ee63524141e3
products:
  - Net Zero
---



# Other Emissions Factor Set

The Other Emissions Factor Set object represents a collection of emissions and conversion factors for various data types and sources that are neither the electricity grid nor scope 3 data types.

|Permission Set Needed| |
|---------------------|--|
|To enter and modify data:|Net Zero Cloud Manager<br/>OR<br/>Net Zero Cloud Admin|


For information about converting the values from one unit of measure to another compatible unit of measure, see [Conversion Factors](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-conversion-factors.md).

Here are the calculated fields:

-   **Refrigerant Leakage Rate (kg/m2) (RefrigerantLeakageRtInKgM2)**

    **Input fields**

    -   Refrigerant Leakage Rate (kg/sqft) (RefrigerantLeakageRtInKgSqft)

    **Calculations**

    -   Refrigerant Leakage Rate (kg/m2) = Refrigerant Leakage Rate (kg/sqft) × Conversion constant for m2

-   **Refrigerant Leakage Rate (kg/sqft) (RefrigerantLeakageRtInKgSqft)**

    **Input Fields**

    -   Refrigerant Leakage Rate (kg/m2) (RefrigerantLeakageRtInKgM2)

    **Calculations**

    Refrigerant Leakage Rate (kg/sqft) = Refrigerant Leakage Rate (kg/m2) × Conversion constant for sqft


-   **[Other Emissions Factor Set Item](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-other-emission-factors-set-item.md)**  


    The Other Emissions Factor Set item object represents the individual entries for emissions and conversion factors for various data types and sources that are neither the electricity grid nor scope 3 data types.


