---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0cd0148dacbc02856bdf284fbb62681cd0c2a51b77720ac4781a5f3c4401077
title: Carbon Inventory Sources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_asset_inventory.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_asset_inventory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9033a791caa1d756b6a39325f0247ded18b984bcb1116d1611315d46afe30ce9
description: Determine the emissions sources within your organizational boundary that you want to include in your carbon inventory. Then create a Sources record for each emissions source. Emissions sources are buildings, vehicles, or general scope 3, including business travel or procurement records. You can track energy usage for emissions that are defined.
products:
  - Net Zero
release: "264"
---
# Carbon Inventory Sources

Determine the emissions sources within your organizational boundary that you want to include in your carbon inventory. Then create a Sources record for each emissions source. Emissions sources are buildings, vehicles, or general scope 3, including business travel or procurement records. You can track energy usage for emissions that are defined.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_important.png)

Important How Net Zero Cloud calculates carbon impact is determined by whether an asset is owned or leased. Generally, the Greenhouse Gas Protocol considers owned or operated assets to produce scope 1 emissions calculations, and leased assets to produce scope 2 emissions calculations. For more information, see [Greenhouse Gas Protocol Corporate Standard](http://ghgprotocol.org/corporate-standard).

- **[Add a Record for a Stationary Asset Environmental Source](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_building_asset.htm&release=264.0.0&type=5)**  
    A building asset, such as an office building, data center, or warehouse, is considered a stationary asset environmental source. For energy use records and carbon footprint records, a stationary asset is categorized as a commercial building or a data center. You can also include residential, multifamily, and industrial buildings under the commercial building category.
- **[Add a Record for Each Vehicle Asset Emissions Source](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_vehicle_asset.htm&release=264.0.0&type=5)**  
    A vehicle, such as fleet vehicles, corporate aircraft, and company shuttle is considered a vehicle asset emissions source. When you create an energy use record with the fleet vehicle or private jet record type, you can associate the vehicle asset with the record to track carbon sources by region.
- **[Add a Record for Each Scope 3 Emissions Source](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_scope3_asset.htm&release=264.0.0&type=5)**  
    A scope 3 activity that is the source of greenhouse gas emissions is considered a scope 3 emissions source. When you create an energy use record, you can associate the scope 3 emissions source with the record to track carbon sources by activity.
- **[Create Net Zero Contacts](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_contacts.htm&release=264.0.0&type=5)**  
    Create a contact record for each of your key contacts and stakeholders. Associate a contact with an energy use record to link the contact information of the person responsible for providing the energy usage data with the record.
- **[Create Suppliers](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_energy_service_providers.htm&release=264.0.0&type=5)**  
    Add your suppliers, such as energy service providers ahead of time to avoid duplication. For example, enter the utility providers for your buildings, renewable energy service providers associated with renewable energy contracts, and the suppliers represented in your procurement data.

#### See Also

- [Greenhouse Gas Emissions](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_ghg_emissions.htm&release=264.0.0&type=5 "The Greenhouse Gas Protocol established an inventory that categorizes greenhouse gas (GHG) emissions to delineate direct and indirect emissions sources. Use Salesforce Net Zero Cloud to collect, categorize, analyze, and report energy usage data for all business activities of your organization from various sources.")
- [Create Record Types](https://help.salesforce.com/articleView?id=platform.creating_record_types.htm&type=5&language=en_US)