---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cadf258a1aee50f7b1b2287d7679c3013b9869b43618bdbab764db4130be0ac6
title: How are Data Gaps From Missing Energy Use Data Filled?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_how_data_gaps_missing_energy_use_data_filled.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_how_data_gaps_missing_energy_use_data_filled.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10eb9cd2f10ea44dad56952cf83eb108aff95c333a6641c60910e336e9d46cce
description: Energy use data for a fuel type can be missing from the carbon footprint data, creating data gaps. To resolve these data gaps, the data-gap-filling process provides fill data estimates for the energy use data. A daily average of energy consumption is calculated for the selected fuel type for the carbon footprint reporting year. The averages are calculated in kWh, a common unit across energy use records.
products:
  - Net Zero
release: "264"
---
# How are Data Gaps From Missing Energy Use Data Filled?

Energy use data for a fuel type can be missing from the carbon footprint data, creating data gaps. To resolve these data gaps, the data-gap-filling process provides fill data estimates for the energy use data. A daily average of energy consumption is calculated for the selected fuel type for the carbon footprint reporting year. The averages are calculated in kWh, a common unit across energy use records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

The fill data is generated based on:

- Fuel Type for a stationary asset.
- Fill Method: The data-gap-filling method can be selected based on whether data is available for these fill methods:
- - Building Energy Intensity: If a building energy intensity record is referenced in the carbon footprint record, the fill data is estimated using the building energy intensity value.
    - Regional Building Energy Intensity: If the regional building energy intensity record is referenced in the carbon footprint record, the fill data is estimated using the regional building energy intensity value.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
        
        Note The fuel type dropdown lists the supported fuel types for Building Energy Intensity and Regional Building Energy Intensity. You can't use any other values, including custom fuel types.
    - Previous Year Daily Average: If a previous year’s annual carbon footprint record is associated with the carbon footprint, the fill data is estimated using the energy use records associated with the previous year annual carbon footprint record. To generate the fill data value using the previous year’s data, at least one energy use record with one day's energy consumption for a fuel type is required for the previous year.
    - Current Year Daily Average: The fill data is estimated using an average of the existing energy use values associated with the carbon footprint. To generate the fill data value using the current year’s data, at least one energy use record with one day's energy consumption for a fuel type is required for the current year.
    - Manual: Enter the fill data value for the selected fuel type based on your best estimates. You can use this option if the other methods aren’t available.