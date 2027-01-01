---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b797a88a936c00baa9cb01d6c29e1c2885bed58e658400e95ef198c36f25a0f
title: Sync Data from Necessary Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_analytics_stationary_asset_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_stationary_asset_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f05413f057a0ae76e6f4f2ea972c26ed577ca805de43fd6cffa77f80f6de31bb
description: The Einstein Discovery model needs features from specific objects to generate predictions about the carbon emissions and fuel consumption of stationary assets for a specific year.
products:
  - Net Zero
release: "264"
---
# Sync Data from Necessary Objects

The Einstein Discovery model needs features from specific objects to generate predictions about the carbon emissions and fuel consumption of stationary assets for a specific year.

Add these objects to the data sync.

- Electricity Emissions Factor
- Other Emissions Factor Set
- Other Emissions Factor Set Item
- Refrigerant Emissions Factor
- Stationary Asset Energy Use
- Stationary Asset Environmental Source

Ensure that these fields are synced.

 
| Object | Field |
| --- | --- |
| Electricity Emissions Factor Set | Electricity Emissions Factor Set ID |
| Electricity Emissions Factor Set | Market-Based CO2e Emissions Rate (tonnes/MWh) |
| Other Emissions Factor Set | Other Emissions Factor Set ID |
| Other Emissions Factor Set Item | CO2e Emissions Factor (tCO2e/MWh) |
| Other Emissions Factor Set Item | Fuel Type |
| Other Emissions Factor Set Item | Other Emissions Factor Set ID |
| Other Emissions Factor Set Item | Other Emissions Factor Set Item ID |
| Other Emissions Factor Set Item | Supplied CO2e Emissions Factor |
| Refrigerant Emissions Factor | Global Warming Potential |
| Refrigerant Emissions Factor | Refrigerant Emissions Factor Set ID |
| Stationary Asset Energy Use | Allocated Renewable Energy (kWh) |
| Stationary Asset Energy Use | Electricity Emissions Factor Set ID |
| Stationary Asset Energy Use | End Date |
| Stationary Asset Energy Use | Fuel Consumption |
| Stationary Asset Energy Use | Fuel Type |
| Stationary Asset Energy Use | Name |
| Stationary Asset Energy Use | Other Emissions Factor Set ID |
| Stationary Asset Energy Use | Refrigerant Emissions Factor Set ID |
| Stationary Asset Energy Use | Stationary Asset Environmental Source |
| Stationary Asset Energy Use | Start Date |
| Stationary Asset Energy Use | Supplemental Scope 1 Emissions |
| Stationary Asset Energy Use | Supplemental Scope 2 Location-Based Emissions |
| Stationary Asset Energy Use | Supplemental Scope 2 Market-Based Emissions |
| Stationary Asset Energy Use | Total Fuel Consumption (kWh) |
| Stationary Asset Energy Use | Total Renewable Energy (kWh) |
| Stationary Asset Environmental Source | Business Region |
| Stationary Asset Environmental Source | City |
| Stationary Asset Environmental Source | Country |
| Stationary Asset Environmental Source | Name |
| Stationary Asset Environmental Source | Occupied Floor Area |
| Stationary Asset Environmental Source | Occupied Floor Area Unit |
| Stationary Asset Environmental Source | State |
| Stationary Asset Environmental Source | Stationary Asset Environmental Source ID |
| Stationary Asset Environmental Source | Stationary Asset Type |

#### See Also

- [Add and Remove Local Salesforce Objects and Fields from Data Sync](https://help.salesforce.com/articleView?id=analytics.bi_integrate_connectors_salesforce_local_add_remove_objects.htm&type=5&language=en_US)