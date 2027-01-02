---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08b21f6d7f2a54b5412444e6bfb7a40b24af59b6c66fa48924fda0cea8181b4e
title: Freight Hauling Energy Use
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-calc-eur-freight-hauling.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-eur-freight-hauling.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e6346c95abc143c739b9674b59485bf3a4aad09e85737e78e497ffdfd85460f
products:
  - Net Zero
---



# Freight Hauling Energy Use

The Freight Hauling Energy Use object represents the energy consumption related to freight hauling.

|Permission Set Needed| |
|---------------------|--|
|To enter and modify data:|Net Zero Cloud Manager<br/>OR<br/>Net Zero Cloud Admin|


For information about converting the values from one unit of measure to another compatible unit of measure, see [Conversion Factors](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-conversion-factors.md).

Here are the calculated fields:

-   **CH4 Emissions (kg) (Ch4EmissionsInKg)**

    **Input Fields**

    -   Distance (Distance)

    -   Distance Unit (DistanceUnit)

    -   Freight Hauling Emissions Factors (FrgtHaulingEmssnFctr)

    -   Weight (Weight)

    -   Weight Unit (WeightUnit)

    **Calculations**

    CH4 Emissions (kg) = Distance (where Distance Unit = “Kilometers”, convert if necessary) × Weight (where Weight Unit = “kg”, convert if necessary) × FrgtHaulingEmssnFctr.CH4 Emissions Factor (convert to kg/tonne-km ) (where FrgtHaulingEmssnFctr.Freight Hauling Mode = Freight Hauling Mode)/1000


-   **CO2 Emissions (kg) (Co2EmissionsInKg)**

    **Input Fields**

    -   Distance (Distance)

    -   Distance Unit (DistanceUnit)

    -   Freight Hauling Emissions Factors (FrgtHaulingEmssnFctr)

    -   Weight (Weight)

    -   Weight Unit (WeightUnit)

    **Calculations**

    CO2 Emissions (kg) = Distance (where Distance Unit= “Kilometers”, convert if necessary) × Weight (where Weight Unit = “kg”, convert if necessary) × FrgtHaulingEmssnFctr.CO2 Emissions Factor (convert to kg/tonne-km ) (where FrgtHaulingEmssnFctr.Freight Hauling Mode = Freight Hauling Mode)/1000


-   **N2O Emissions (kg) (N2oEmissionsInKg)**

    **Input Fields**

    -   Distance (Distance)

    -   Distance Unit (DistanceUnit)

    -   Freight Hauling Emissions Factors (FrgtHaulingEmssnFctr)

    -   Weight (Weight)

    -   Weight Unit (WeightUnit)

    **Calculations**

    N2O Emissions (kg) = Distance (where Distance Unit= “Kilometers”, convert if necessary) × Weight (where Weight Unit = “kg”, convert if necessary) × FrgtHaulingEmssnFctr.N2O Emissions Factor (convert to kg/tonne-km ) (where FrgtHaulingEmssnFctr.Freight Hauling Mode = Freight Hauling Mode)/1000


-   **Scope 3 Emissions (tCO2e) (Scope3EmissionsIntCo2e)**

    **Input Fields**

    -   N2O Emissions (kg) (N2oEmissionsInKg)

    -   CO2 Emissions (kg) (Co2EmissionsInKg)

    -   CH4 Emissions (kg) (Ch4EmissionsInKg)

    -   Scope 3 Category (Scope3Category)

    -   Supplemental Scope 3 Emissions (SuplScope3Emissions)

    -   Freight Hauling Emissions Factors (FrgtHaulingEmssnFctr)

    **Calculations**

    Scope 3 Emissions (tCO2e) = (CO2 Emissions (kg) + CH4 Emissions (kg) × FrgtHaulingEmssnFctr.Other Emissions Factors.CH4 Global Warming Potential +N2O Emissions (kg) × FrgtHaulingEmssnFctr.Other Emissions Factors.N2O Global Warming Potential)/1000 + Supplemental Scope 3 Emissions

    **Default Value**

    Supplemental Scope 3 Emissions


