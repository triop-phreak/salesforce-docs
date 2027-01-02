---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4efcd3853a24cae30e9d7b60b399e1729e76f65a5092cfc4f6f31f637e4e1e13
title: Data Gap Filling
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-calc-data-gap-filling.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-data-gap-filling.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da0c9f77ec1123972d2e342e86ac7d6f58963f1b45f9f939621278c144782611
products:
  - Net Zero
---

# Data Gap Filling

You can locate the sources of gaps in carbon footprint record data and resolve them.

Here are the calculated fields:

Input fields

-   Building Energy Intensity Value (BldgEnrgyIntensityVal)


    -   Annual Intensity Value (kWh/m2) (AnnualIntensityValueInKwhM2)

-   Stationary Asset Carbon Footprint (StnryAssetCrbnFtprnt)


    -   Regional Building Energy Intensity (RegionalBldgEnergyIntensity)

    -   Building Energy Intensity (BuildingEnergyIntensity)

    -   Occupied Floor Area (OccupiedFloorArea)

-   Stationary Asset Energy Use (StnryAssetEnrgyUse)


    -   Total Fuel Consumption (kWh) (TotalFuelConsumptionInKwh)

    -   Start Date (StartDate)

    -   End Date (EndDate)


Calculations

-   If Fill Method = Regional Building Energy Intensity, then

    Fill Data = StnryAssetCrbnFtprnt.RegionalBldgEnergyIntensity.BldgEnrgyIntensityVal (for the fuel type).Annual Intensity Value (kWh/m2) \* Occupied Floor Area/365 \* data gap duration

-   If Fill Method = Building Energy Intensity, then

    Fill Data = StnryAssetCrbnFtprnt.BuildingEnergyIntensity.BldgEnrgyIntensityVal (for the fuel type).Annual Intensity Value (kWh/m2) \* Occupied Floor Area/365 \* data gap duration

-   If Fill Method = Previous Year Daily Average, then

    Fill Data = SUM(StnryAssetCrbnFtprnt.PrevYrAnnlCarbonFootprint.StnryAssetEnrgyUse.Total Fuel Consumption (kWh)) / SUM(StnryAssetCrbnFtprnt.PrevYrAnnlCarbonFootprint.StnryAssetEnrgyUse.End Date - StnryAssetCrbnFtprnt.PrevYrAnnlCarbonFootprint.StnryAssetEnrgyUse.Start Date) for the selected fuel type

-   If Fill Method = Current Year Daily Average, then

    Fill Data = SUM(StnryAssetCrbnFtprnt.StnryAssetEnrgyUse.Total Fuel Consumption (kWh)) / SUM(StnryAssetCrbnFtprnt.StnryAssetEnrgyUse.End Date - StnryAssetCrbnFtprnt.StnryAssetEnrgyUse.Start Date) for the selected fuel type


