---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: facf9319c2ecc6ebbb04575aa838914109d684b87c5a0576fd01c0f18bb57809
title: Consumption Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_carbon_inv.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_carbon_inv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfe6612d60df2f925cfb7846c215712f9ea01441a567a00f3e39de9a437e03f0
description: Use your utility bills and travel records to record the energy consumption for your assets and travel activities. Create individual records for energy usage for any reporting period such as weekly, monthly, or yearly.
products:
  - Net Zero
release: "264"
---
# Consumption Records

Use your utility bills and travel records to record the energy consumption for your assets and travel activities. Create individual records for energy usage for any reporting period such as weekly, monthly, or yearly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_important.png)

Important Only the user who created the asset or footprint records or who has either View All Records or Modify All Records access to the records can view the records in the lookup fields. To enable a user to view records created by other users, your Salesforce administrator must enable the View All Records or Modify All Records access for the user on the required objects. For more information about setting permissions, see [Troubleshoot Object and Record Access Issues](https://help.salesforce.com/articleView?id=admin_insufficient_privileges_map.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note By default, only your Salesforce administrator can delete records. However, you can delete records if you have Modify All Records access or your Salesforce administrator can grant delete access to users for the objects.

- **[Energy Use Records](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_energy_use_record_types.htm&release=264.0.0&type=5)**  
    The energy use record determines the consumption data type that you enter. Though optional fields in an energy use record aren’t used for calculations, you can enter information in these fields to trigger auto-calculations. Altering the emissions factors of energy use records don’t change or recalculate the record.
- **[Create a Stationary Asset Energy Use Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_stationary_asset_energy_use.htm&release=264.0.0&type=5)**  
    Create a record for each reporting or billing period per stationary asset.
- **[Create a Vehicle Asset Energy Use Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_vehicle_asset_energy_use.htm&release=264.0.0&type=5)**  
    Create a record for each reporting period or fueling record for each fleet vehicle. You can aggregate the fuel used and the distance traveled over multiple trips into a single record. For owned assets, emissions are calculated as scope 1. For leased assets, emissions are calculated as scope 3.
- **[Create a Freight Hauling Energy Use Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_freight_hauling_energy_use.htm&release=264.0.0&type=5)**  
    Create a record for movement of freight by air, rail, sea, or road. The freight hauling mode must match the mode chosen on the freight hauling emissions factor record. Net Zero Cloud automatically performs any unit conversions necessary for calculations.
- **[Create a Rental Car Energy Use Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_rental_car_energy_use.htm&release=264.0.0&type=5)**  
    Create a rental car record for each rental car. Rental cars are scope 3 category, so rental car energy use records must match the rental car emissions factors.
- **[Create an Air Travel Energy Use Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_air_travel_energy_use.htm&release=264.0.0&type=5)**  
    Create a record for all air travel in each reporting period. Associate an air travel record with a vehicle asset to track emissions by region.
- **[Create a Hotel Stay Energy Use Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_hotel_stay_energy_use.htm&release=264.0.0&type=5)**  
    Create a record for each individual hotel stay. Associate a hotel stay record with a stationary asset record.
- **[Create a Ground Travel Energy Use Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_ground_travel_energy_use.htm&release=264.0.0&type=5)**  
    To track emissions by region, associate ground travel records with a scope 3 asset. Create a record for each ground travel type and each reporting period. Ground travel is a scope 3 category, so ground travel energy use records must match the ground travel emissions factors record. The ground travel record types are personal car, taxi, limousine, and subway, train, or trolley. In calculations, Net Zero Cloud treats taxis and limousines identically and the subway, train, and trolley choices identically. All calculations require ground travel emissions factors.
- **[Create a Scope 3 Procurement Summary Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_scope3_procurement_summary.htm&release=264.0.0&type=5)**  
    Create a record represents the amount that the organization spends for an individual procurement category. Scope 3 procurement summary quantifies the effect on atmospheric warming, represented in tonnes of carbon dioxide equivalent (tCO₂e) by using a matched emissions factor from an associated Procurement Emissions Factor Item record.
- **[Create a Generated Waste Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_generated_waste_record.htm&release=264.0.0&type=5)**  
    Create a record for all the waste generated in operations, the waste generated while treating end-of-life products that were sold, and other types of generated waste.
- **[Conditions for Automatic Creation of Carbon Footprints](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_conditions_for_auto_carbon_footprint_creation.htm&release=264.0.0&type=5)**  
    When an energy use record is created without the carbon footprint information, you can set the Net Zero Cloud configuration options to automatically assign or create a carbon footprint.