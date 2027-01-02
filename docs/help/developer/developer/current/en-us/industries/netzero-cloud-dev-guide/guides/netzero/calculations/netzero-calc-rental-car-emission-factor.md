---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: acf6c9bc1ef93eaa84233773432fcc39d2338ecacfaa7679b9532981a48c2f5f
title: Rental Car Emission Factor
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-calc-rental-car-emission-factor.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-rental-car-emission-factor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6b0905cffddc1fe30b4947c1ca3658684dba263f288cde64652b4cf7f65ac4a
products:
  - Net Zero
---

# Rental Car Emission Factor

The Rental Car Emission Factor object represents the emissions factors for scope 3 rental car usage.

For information about converting the values from one unit of measure to another compatible unit of measure, see [Conversion Factors](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-conversion-factors.md).

Here are the calculated fields:

-   **Fuel Efficiency (mpg) (FuelEfficiencyInMpg)**

    **Input Fields**

    -   Fuel Efficiency Unit (FuelEfficiencyUnit)

    -   Fuel Efficiency (FuelEfficiency)

    **Calculations**

    Fuel Efficiency (mpg) = Fuel Efficiency × Conversion factor for mpg


