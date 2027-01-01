---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a24be8ba255f5819aff3d68273f92b86d6e7bb754aa4737b2c43d137ac189cf7
title: "Example: Calculate Emissions for a Custom Fuel Type and Unit of Measure"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_example_calculate_emissions_custom_fuel_type_unitofmeasure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_example_calculate_emissions_custom_fuel_type_unitofmeasure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87860b5a51938f5479deab49811666d63095d4716619aea0e1a41fdcea93b39b
description: In this example, you want to calculate emissions from energy use for the petroleum hydrocarbon gas fuel type for the tCO2/1,000Nm3 unit of measure.
products:
  - Net Zero
release: "264"
---
# Example: Calculate Emissions for a Custom Fuel Type and Unit of Measure

In this example, you want to calculate emissions from energy use for the petroleum hydrocarbon gas fuel type for the tCO2/1,000Nm3 unit of measure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

1. Create a custom fuel type.
    
    Fuel Name = Petroleum hydrocarbon gas
2. Create a unit of measure.
    
    Unit of Measure Name = 1000Nm3
    
    Unit of Measure Type = Volume
3. Map the fuel type to the unit of measure.
    
    Fuel Type = Petroleum hydrocarbon gas
    
    Unit of Measure = 1000Nm3
4. Create a unit of measure conversion.
    
    Fuel Name = Petroleum hydrocarbon gas
    
    Source Unit of Measure = 1000Nm3
    
    Target Unit of Measure = kWh
    
    Conversion Factor = User provided conversion factor to convert source UOM to target UOM. For example, user provides a conversion factor of 0.01086 to convert 1000Nm3 to kWh for fuel type Petroleum hydrocarbon gas
5. Create an emissions factor set item.
    
    Name = Petroleum hydrocarbon gas OEFSI
    
    Fuel Type = Petroleum hydrocarbon gas
    
    CO2 Emissions Factor = 5 g/kWh
6. Create a stationary asset energy use record using the custom fuel type.
    
    Fuel Type = Petroleum hydrocarbon gas \[Custom\]
    
    Fuel Consumption = 31
    
    Fuel Consumption Unit = 1000Nm3 \[Custom\]
    
    Other Emissions Factors = Petroleum hydrocarbon gas OEFSI
    
    Fuel Consumption (kWh) = 31 (1000Nm3) \* 0.01086 (kWh) = 0.33666 kWh
    
    Emissions in tCO2e = 0.33666 (kWh) \* 5 (g/kWh) = 1.6833 g Co2e = 1.68333/1000000 tCo2e