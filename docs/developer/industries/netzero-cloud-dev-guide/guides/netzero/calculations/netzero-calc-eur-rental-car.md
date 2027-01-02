---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 500e8ba706c5628191b7622b0edf1230d13b0e8531aae3597d5a8fedea5e3257
title: Rental Car Energy Use
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-calc-eur-rental-car.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-eur-rental-car.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9246daafdd3aa05044740b95617d02e68262462f95a1adb4c668dc0fc7fc3fda
products:
  - Net Zero
---



# Rental Car Energy Use

The Rental Car Energy Use object represents the energy consumption related to rental cars.

|Permission Set Needed| |
|---------------------|--|
|To enter and modify data:|Net Zero Cloud Manager<br/>OR<br/>Net Zero Cloud Admin|


For information about converting the values from one unit of measure to another compatible unit of measure, see [Conversion Factors](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-conversion-factors.md).

Here are the calculated fields:

-   **Fuel Efficiency (L/100 km) (FuelEfficiencyInLkm)**

    **Input Fields**

    Rental Car Emissions Factor (RentalCarEmssnFctr)

    **Calculations**

    If RentalCarEmssnFctr.Fuel Efficiency Unit = “L per 100 km”, then Fuel Efficiency (L/100 km) = RentalCarEmssnFctr.Fuel Efficiency.

    If RentalCarEmssnFctr.Fuel Efficiency Unit = “Miles per Gallon”, then Fuel Efficiency (L/100 km) = RentalCarEmssnFctr.Fuel Efficiency/235.215.


-   **Fuel Efficiency (mpg) (FuelEfficiencyInMpg)**

    **Input Fields**

    Rental Car Emissions Factor (RentalCarEmssnFctr)

    **Calculations**

    If RentalCarEmssnFctr.Fuel Efficiency Unit = “Miles per Gallon”, then Fuel Efficiency (mpg) = RentalCarEmssnFctr.Fuel Efficiency.

    If RentalCarEmssnFctr.Fuel Efficiency Unit = “L per 100 km”, then Fuel Efficiency (mpg) = 235.215/RentalCarEmssnFctr.Fuel Efficiency.


-   **CH4 Emissions (kg) (Ch4EmissionsInKg)**

    **Input Fields**

    -   Total Fuel Consumption (US Gallons) (TotalFuelConsumptionInGal)

    -   Fuel Efficiency (mpg) (FuelEfficiencyInMpg)

    -   Fuel Type (FuelType)

    -   Rental Car Emissions Factor (RentalCarEmssnFctr)

    -   CH4 Emissions Factor Unit (Ch4EmissionFactorUnit)

    **Calculations**

    If CH4 Emissions Factor Unit = "g/km", or "kg/km", or "g/mile", or "kg/mile" then CH4 Emissions (kg) = Total Fuel Consumption (US Gallons) × Fuel Efficiency (mpg) × 1.60934 × RentalCarEmssnFctr.Other Emissions Factor Set Item.CH4 Emissions Factor where Fuel Type = OtherEmissionFactor.Fuel Type and CH4 Emissions Factor converted to Kg/Km.

    If CH4 Emissions Factor Unit is not = "g/km", or "kg/km", or "g/mile", or "kg/mile" then CH4 Emissions (kg) = Total Fuel Consumption (US Gallons) × RentalCarEmssnFctr.Other Emissions Factor Set Item.CH4 Emissions Factor converted to Kg/Gallon.


-   **CO2 Emissions (kg) (Co2EmissionsInKg)**

    **Input Fields**

    -   Total Fuel Consumption (US Gallons) (TotalFuelConsumptionInGal)

    -   Rental Car Emissions Factor (RentalCarEmssnFctr)

    **Calculations**

    CO2 Emissions (kg) = Total Fuel Consumption (US Gallons) × RentalCarEmssnFctr.Other Emissions Factor Set Item.CO2 Emissions Factor where Fuel Type = Other Emissions Factor Set Item.Fuel Type and Other Emissions Factor Set Item.CO2 Emissions Factor converted to Kg/Gallon.


-   **N2O Emissions (kg) (N2oEmissionsInKg)**

    **Input Fields**

    -   Total Fuel Consumption (US Gallons) (TotalFuelConsumptionInGal)

    -   Fuel Efficiency (mpg) (FuelEfficiencyInMpg)

    -   Fuel Type (FuelType)

    -   Rental Car Emissions Factor (RentalCarEmssnFctr)

    **Calculations**

    If N2O Emissions Factor Unit = "g/km", or "kg/km", or "g/mile", or "kg/mile" then N2O Emissions (kg) = Total Fuel Consumption (US Gallons) × Fuel Efficiency (mpg) × 1.60934 × RentalCarEmssnFctr.Other Emissions Factor Set Item.N2O Emissions Factor where Fuel Type = OtherEmissionFactor.Fuel Type and N2O Emissions Factor converted to Kg/Km.

    If N2O Emissions Factor Unit is not = "g/km", or "kg/km", or "g/mile", or "kg/mile" then N2O Emissions (kg) = Total Fuel Consumption (US Gallons) × RentalCarEmssnFctr.Other Emissions Factor Set Item.N2O Emissions Factor converted to Kg/Gallon.


-   **Scope 3 Emissions (tCO2e) (Scope3EmissionsInTco2e)**

    **Input Fields**

    -   Vendor-Provided Emissions (tCO2e) (VendorProvidedEmissionsInTco2e)

    -   Rental Car Emissions Factor (RentalCarEmssnFctr)

    -   Supplemental Scope 3 Emissions (SuplScope3Emissions)

    -   Total Fuel Consumption (US Gallons) (TotalFuelConsumptionInGal)
    -   N2O Emissions (kg) (N2oEmissionInKg)

    -   CO2 Emissions (kg) (Co2EmissionsInKg)

    -   CH4 Emissions (kg) (Ch4EmissionsInKg)

    **Calculations**

    If vendor-provided emissions exist, then set Scope 3 Emissions (tCO2e) = Vendor-Provided Emissions (tCO2e) + Supplemental Scope 3 Emissions.

    If Vendor-Provided Emissions (tCO2e) = null for the fuel type,

    -   If RentalCarEmssnFctr.OtherEmissionFactor.Supplied CO2e Emissions Factor (kg/Gal) = null then

        Scope 3 Emissions (tCO2e) = CO2 Emissions (kg)/1000 + CH4 Emissions (kg)/1000 × ParentEmissionFactor.CH4 Global Warming Potential + N2O Emissions (kg)/1000 × ParentEmissionFactor.N2O Global Warming Potential + Supplemental Scope 3 Emissions

    -   If RentalCarEmssnFctr.OtherEmissionFactor.Supplied CO2e Emissions Factor != null then

        Scope 3 Emissions (tCO2e) = Total Fuel Consumption (US Gallons) \* RentalCarEmssnFctr.OtherEmissionFactor.Supplied CO2e Emissions Factor (kg/Gal) +Supplemental Scope 3 Emissions

    Default value

    Supplemental Scope 3 Emissions


-   **Total Fuel Consumption (US Gallons) (TotalFuelConsumptionInGal)**

    **Input Fields**

    -   Distance [Distance]

    -   Distance Unit (DistanceUnit)

    -   Fuel Efficiency (mpg) (FuelEfficiencyInMpg)

    **Calculations**

    If Distance Unit = “Miles” and Fuel Efficiency (mpg) \<\> 0, then Total Fuel Consumption (US Gallons) = Distance/Fuel Efficiency (mpg).

    If Distance Unit = “Kilometers” and Fuel Efficiency (mpg) \<\> 0, then Total Fuel Consumption (US Gallons) = Distance/1.60934/Fuel Efficiency (mpg).


-   **Total Fuel Consumption (Liters) (TotalFuelConsumptionInLiter)**

    **Input Fields**

    Total Fuel Consumption (US Gallons) (Total Fuel Consumption (US Gallons))

    **Calculations**

    Total Fuel Consumption (Liters) = Total Fuel Consumption (US Gallons)/0.26417205


