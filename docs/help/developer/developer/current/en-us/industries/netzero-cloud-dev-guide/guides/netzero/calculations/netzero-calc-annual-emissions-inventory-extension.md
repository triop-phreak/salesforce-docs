---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df40a5bbc19781af75eb83057e14824474c4a7019eabd80c2f000de8061cd4ba
title: Annual Emissions Inventory Extension
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-calc-annual-emissions-inventory-extension.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-calc-annual-emissions-inventory-extension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b0adbec2b45241d8abea42989b6ea0f65b0686e23729fef6e0d21f62c85d758
products:
  - Net Zero
---

# Annual Emissions Inventory Extension

The Annual Emissions Inventory object represents additional information about a company's total carbon emissions for a particular year in metric tonnes of CO2e (tCO2e).

Here are the calculated fields:

-   **Allocated Scope 3 Emissions from Fuel and Energy-Related Activity (tCO2e) (AllocScp3EmssnFuelEnrgyActvty)**

    Input Fields

    -   Vehicle Asset Carbon Footprint (VehicleAssetCarbonFootprint)

        -   Scope 3 Emissions from Fuel and Energy-Related Activity (tCO2e) (Scp3EmssnFuelEnrgy)
    -   Stationary Asset Carbon Footprint (StnryAssetCrbnFtprnt)

        -   Scope 3 Emissions from Fuel and Energy-Related Activities (tCO2e) (Scp3FuelEnrgyRelaActv)
    -   Scope 3 Carbon Footprint (Scope3CrbnFtprnt)

        -   Scope 3 Emissions from Fuel and Energy-Related Activity (tCO2e) (Scp3EmssnFuelEnergyActivity)
    Calculations

    Allocated Scope 3 Emissions from Fuel and Energy-Related Activity (tCO2e) = SUM(Scope3CrbnFtprnt.Scope 3 Emissions from Fuel and Energy-Related Activity (tCO2e)) + SUM(VehicleAssetCrbnFtprnt.Scope 3 Emissions from Fuel and Energy-Related Activity (tCO2e)) + SUM(StnryAssetCrbnFtprnt.Scope 3 Emissions from Fuel and Energy-Related Activities (tCO2e))

-   **Allocated Scope 3 Market-Based Emissions from Fuel and Energy-Related Activity (tCO2e) (AllocScp3MktEmssnFuelEnrgy)**

    Input Fields

    -   Scope 3 Emissions from Fuel and Energy-Related Activity Override (tCO2e) (Scp3EmssnFuelEnrgyActvtyOvride)
    -   Vehicle Asset Carbon Footprint (VehicleAssetCarbonFootprint)

        -   Scope 3 Emissions from Fuel and Energy-Related Activity (tCO2e) (Scp3EmssnFuelEnrgy)
    -   Stationary Asset Carbon Footprint (StnryAssetCrbnFtprnt)

        -   Scope 3 Market-Based Emissions from Fuel and Energy-Related Activity (tCO2e) (Scp3MktEmssnFuelEnrgy)
    -   Scope 3 Carbon Footprint (Scope3CrbnFtprnt)

        -   Scope 3 Emissions from Fuel and Energy-Related Activity (tCO2e) (Scp3EmssnFuelEnergyActivity)
    Calculations

    Allocated Scope 3 Market-Based Emissions from Fuel and Energy-Related Activity (tCO2e) = SUM(Scope3CrbnFtprnt.Scope 3 Emissions from Fuel and Energy-Related Activity (tCO2e)) + SUM(VehicleAssetCrbnFtprnt.Scope 3 Emissions from Fuel and Energy-Related Activity (tCO2e)) + SUM(StnryAssetCrbnFtprnt.Scope 3 Market-Based Emissions from Fuel and Energy-Related Activity (tCO2e))


