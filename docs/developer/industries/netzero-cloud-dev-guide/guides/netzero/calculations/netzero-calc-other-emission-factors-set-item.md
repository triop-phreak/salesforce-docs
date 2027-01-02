---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16645ed858a1aca3a267f0dc56bcbc54f11452df4a3c838013d290e5b24d933b
title: Other Emissions Factor Set Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-calc-other-emission-factors-set-item.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-other-emission-factors-set-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1a4eaa6b84136a1904c019981e9d7200e211e3ce9df9ddaf2a9c8dec0c0a7ea
products:
  - Net Zero
---



# Other Emissions Factor Set Item

The Other Emissions Factor Set item object represents the individual entries for emissions and conversion factors for various data types and sources that are neither the electricity grid nor scope 3 data types.

|Permission Set Needed| |
|---------------------|--|
|To enter and modify data:|Net Zero Cloud Manager<br/>OR<br/>Net Zero Cloud Admin|


## Stationary Fuels

Stationary fuels in Net Zero Cloud represent electricity, city gas, cooling, diesel, fuel oil, heat, heavy oil, kerosene, light oil, liquid natural gas (LNG), natural gas, propane,and steam. Alternatively, you can add your own custom stationary fuels using the custom fuel framework. See [Configure Custom Values for Net Zero Cloud](https://help.salesforce.com/s/articleView?id=netzero_admin_configure_additional_values.htm).

|Unit/Fuel Type|CO2 Emissions Factor Unit|CH4 Emissions Factor Unit|N2O Emissions Factor Unit|Supplied CO2e Emissions Factor Unit|
|--------------|-------------------------|-------------------------|-------------------------|-----------------------------------|
|g/km| | | | |
|g/kWh|√|√|√|√|
|g/MMBtu|√|√|√|√|
|kg/kWh|√|√|√|√|
|kg/MJ|√|√|√|√|
|kg/MMBtu|√|√|√|√|
|kg/GJ|√|√|√|√|
|tonnes/kWh| | | |√|
|tonnes/L| | | | |
|tonnes/GJ| | | |√|
|tonnes/MWh| | | |√ (default)|
|tonnes/MMBtu| | | |√|

## Mobile Fuels

Standard mobile fuels supported in Net Zero Cloud are autogas/LPG, biodiesel, compressed natural gas (CNG), diesel, ethanol, and gasoline. Alternatively, you can add your own custom mobile fuels using the custom fuel framework. See [Configure Custom Values for Net Zero Cloud](https://help.salesforce.com/s/articleView?id=netzero_admin_configure_additional_values.htm).

|Unit/Fuel Type|CO2 Emissions Factor Unit|CH4 Emissions Factor Unit|N2O Emissions Factor Unit|Supplied CO2e Emissions Factor Unit|
|--------------|-------------------------|-------------------------|-------------------------|-----------------------------------|
|g/km| |√|√| |
|g/US gal|√|√|√|√|
|kg/L|√|√|√|√|
|kg/US gal|√|√|√|√ (default)|
|g/L|√ (default)|√ (default)|√ (default)|√|
|kg/kl|√|√|√| |
|g/kl|√|√|√| |
|kg/km| |√|√| |
|g/miles| |√|√| |
|kg/miles| |√|√| |
|tonnes/kl| | | |√|
|tonnes/L| | | |√|

## Mobile Fuels - Electricity

|Unit/Fuel Type|CO2 Emissions Factor Unit|CH4 Emissions Factor Unit|N2O Emissions Factor Unit|Supplied CO2e Emissions Factor Unit|
|--------------|-------------------------|-------------------------|-------------------------|-----------------------------------|
|g/km|√|√|√| |
|g/kWh|√|√|√|√|
|g/MMBtu| | | | |
|kg/kWh|√|√|√|√ (default)|
|kg/km|√|√|√| |
|g/miles|√|√|√| |
|kg/miles|√|√|√| |

## Mobile Fuels - Jet Fuel

|Unit/Fuel Type|CO2 Emissions Factor Unit|CH4 Emissions Factor Unit|N2O Emissions Factor Unit|Supplied CO2e Emissions Factor Unit|
|--------------|-------------------------|-------------------------|-------------------------|-----------------------------------|
|g/US gal|√|√|√|√|
|kg/L|√|√|√|√|
|kg/US gal|√|√|√|√ (default)|
|g/L|√|√|√|√|
|kg/kl|√|√|√| |
|g/kl|√|√|√| |
|tonnes/kl| | | |√|
|tonnes/L| | | |√|

**note:** When you select the diesel fuel type, which can be a stationary or a mobile fuel type, ensure that the Other Emissions Factor Set Item record selected is associated with the appropriate emissions factor units for diesel. For more information, see Other Emissions Factor Set Item Supplied Emission Factors in [Conversion Factors](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-conversion-factors.md).

Here are the calculated fields:

-   **CO2e Emissions Factor (tCO2e/MWh) (Co2eEmissionFactorInTco2eMwh)**

    **Input Fields**

    -   Electricity Emissions Factor Set (ElectricityEmssnFctrSet)


        -   CH4 Emissions Rate (Ch4EmissionRate)

        -   CH4 Emissions Rate Unit (Ch4EmissionRateUnit)

        -   CO2 Emissions Rate (Co2EmissionRate)

        -   N2O Emissions Rate (N2oEmissionRate)

        -   N2O Emissions Rate Unit (N2oEmissionRateUnit)

        -   CH4 Emissions Factor (Ch4EmissionFactor)
        -   N2O Emissions Factor (N2oEmissionFactor)
    -   Parent Emissions Factor (ParentEmissionFactor)

    **Calculations**

    If FuelType is stationary fuels, then convert CO2 Emissions Factor, CH4 Emissions Factor, and N2O Emissions Factor to tonnes/MWh.

    CO2e Emissions Factor (tCO2e/MWh) =CO2 Emissions Factor + CH4 Emissions Factor × ParentEmissionFactor.CH4 Global Warming Potential + N2O Emissions Factor × ParentEmissionFactor.N2O Global Warming Potential

-   **CO2e Emissions Factor (tCO2e/GJ) (Co2eEmissionFactorInTco2eGj)**

    **Input Fields**

    -   CO2e Emissions Factor (tCO2e/MWh) (Co2eEmissionFactorInTco2eMwh)
    **Calculations**

    CO2e Emissions Factor (tCO2e/GJ) = CO2e Emissions Factor (tCO2e/MWh) × Conversion factor for tonnes/GWhGJ


