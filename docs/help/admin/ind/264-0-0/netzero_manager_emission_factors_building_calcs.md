---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2a64b4cc938daa57d26e32b503d361f541afbb9050c3ecc3a11c2318d73f3b3
title: Emissions Factors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_emission_factors_building_calcs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_emission_factors_building_calcs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c51c8538c16b93ebcd9c318a9ee20eebfaa147cb72d54c557e481372a4d3097
description: To complete the emissions calculations, the energy use record gathers data from the emissions factors. The supplied values are industry-standard averages that Salesforce uses in its own calculations, but you can also use your own.
products:
  - Net Zero
release: "264"
---
# Emissions Factors

To complete the emissions calculations, the energy use record gathers data from the emissions factors. The supplied values are industry-standard averages that Salesforce uses in its own calculations, but you can also use your own.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

A key component of a carbon inventory is an accurate accounting of the emissions associated with the organization’s electricity and other energy usage. To turn energy usage data into carbon dioxide equivalent (CO2e), a standard unit for measuring carbon footprints, the energy data is transformed into reportable carbon numbers.

Carbon footprint measurements aim to gauge the impact of each greenhouse gas in terms of the amount of CO2 that creates equivalent atmospheric warming. This value is often reported in metric tons or metric tonnes (tCO2e).

For example, to calculate the CO2e associated with driving a diesel-powered company shuttle, Net Zero Cloud requires data on the quantity of carbon dioxide (CO2), methane (CH4), and nitrous oxide (N2O) that are associated with a given quantity of diesel fuel burned (for CO2) and the distance that the vehicle traveled (for CH4 and N2O).

Net Zero Cloud includes emissions factor reference data for a wide range of activities. You can load emissions factors to Net Zero Cloud and also change the loaded data. Review the provided data and add your own data to ensure that the conversion factors match your organization’s needs. For information about loading emissions factors reference data, see [Manage Reference Data In Net Zero Cloud](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_reference_data.htm&language=en_US).

## Calculating Electricity Emissions Data

In keeping with the Greenhouse Gas Protocol guidance, Net Zero Cloud offers two approaches for calculating scope 2 emissions associated with electricity usage: location-based and market-based.

The location-based emissions data in units of carbon emissions per MWh of electricity produced is averaged across an electricity grid region. For example, the United States has 27 grid subregions, and other countries also have subgrid data. The included IEA data gives emissions for the entire country. The electricityMap data provides granular subgrid data for a smaller set of countries. US grid emissions data at the subregion level is available as eGRID data. Net Zero Marketplace ships with the latest available data.

You can obtain market-based data directly from your utility or other energy service providers. If these providers have recent and accurate data for the level of carbon emissions arising from their production of electricity, you can use this data because it’s more accurate than location-based data.

Each record in the Electricity Emissions Factor Set object has various fields that are either location based or market based. These fields are delineated in the Electricity Emissions Factor Set grid mix. If you have data that comes directly from your service provider and is more accurate than location-based data, edit the Electricity Emissions Factor Set object record to add those changes in the appropriate market-based fields.

- **[Create an Electricity Emissions Factor Set Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_electricity_emissions_factor_set.htm&release=264.0.0&type=5)**  
    Create a record for each factor that you use to convert electricity usage into estimating carbon dioxide equivalent (CO2e), carbon dioxide (CO2), methane (CH4), and nitrous oxide (N2O) emissions values.
- **[Create an Electricity Lifecycle Emissions Factor Set Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_electricity_lifecycle_emissions_factor_set.htm&release=264.0.0&type=5)**  
    Create a record for each factor you use to calculate greenhouse gas emissions throughout the lifecycle of electricity. It includes emissions from the production of electricity and losses during the transmission and distribution of each kilowatt hour (kWh) of electricity.
- **[Create an Other Emissions Factor Set Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_other_emissions_factor_sets.htm&release=264.0.0&type=5)**  
    Create a record for all the emissions and conversion factors for data types and sources that are neither the electricity grid nor the scope 3 data type.
- **[Create an Other Lifecycle Emission Factor Set Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_other_lifecycle_emission_sactor_set.htm&release=264.0.0&type=5)**  
    Create a record for a collection of emissions factors to calculate emissions throughout the fuel lifecycle, from extraction to end-of-life.
- **[Create a Procurement Emissions Factor Set Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_procurement_emissions_factor_set.htm&release=264.0.0&type=5)**  
    Create a record for all the emissions factors that are used to convert spent amounts in procurement data to carbon emissions in tonnes of carbon dioxide equivalent (tCO2e).
- **[Create an Air Travel Emissions Factor Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_air_travel_emissions_factor.htm&release=264.0.0&type=5)**  
    Create a record for the emissions factors for scope 3 commercial air travel.
- **[Create a Ground Travel Emissions Factor Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_ground_travel_emissions_factor.htm&release=264.0.0&type=5)**  
    Create a record for the emissions factors for scope 3 ground travel.
- **[Create a Hotel Stay Emissions Factor Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_hotel_stay_emissions_factor.htm&release=264.0.0&type=5)**  
    Create a record for the emissions factors for scope 3 hotel stay.
- **[Create a Freight Hauling Emissions Factor Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_freight_hauling_emissions_factor.htm&release=264.0.0&type=5)**  
    Create a record for the emissions factors for scope 3 freight hauling.
- **[Create a Rental Car Emissions Factor Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_rental_car_emissions_factor.htm&release=264.0.0&type=5)**  
    Create a record for the emissions factors for scope 3 rental car usage.
- **[Create a Refrigerant Emissions Factor Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_refrigerant_emissions_factor.htm&release=264.0.0&type=5)**  
    Create a record for the global warming potential values for individual refrigerants. Global warming potential compares the atmospheric radiative forcing of one molecule of refrigerant to that of carbon dioxide.
- **[Create a Waste Disposal Emissions Factor Set Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_waste_disposal_emissions_factor_set_record.htm&release=264.0.0&type=5)**  
    Create a record for the emissions factors for scope 3 waste handling.
- **[Create a Product Emissions Factor Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_product_emissions_factor_record.htm&release=264.0.0&type=5)**  
    Create a record for the emissions factors for calculating quantity-based emissions for a product.
- **[Lock a Dataset from Updates](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_lock_dataset_from_updates.htm&release=264.0.0&type=5)**  
    After you load a reference dataset, prevent an emissions factor value from being updated by locking the emissions factor record.
- **[Get Version Information About a Loaded Dataset](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_view_dataset_load_log.htm&release=264.0.0&type=5)**  
    When you load a reference dataset from Net Zero Marketplace to Net Zero Cloud, Net Zero Cloud creates a reference data load log record to identify the user who loaded the dataset and the version that the emission factor was created from.