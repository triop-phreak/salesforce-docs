---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4738ed03e45ca75ea7ed659453e6f45e0e7a25874af45bd84c4c71b21a4054f
title: Greenhouse Gas Emissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_ghg_emissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_ghg_emissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: caf92c1ec32678811097ab7432292b53fbdb4e657a6e314c678fde96d5988708
description: The Greenhouse Gas Protocol established an inventory that categorizes greenhouse gas (GHG) emissions to delineate direct and indirect emissions sources. Use Salesforce Net Zero Cloud to collect, categorize, analyze, and report energy usage data for all business activities of your organization from various sources.
products:
  - Net Zero
release: "264"
---
# Greenhouse Gas Emissions

The Greenhouse Gas Protocol established an inventory that categorizes greenhouse gas (GHG) emissions to delineate direct and indirect emissions sources. Use Salesforce Net Zero Cloud to collect, categorize, analyze, and report energy usage data for all business activities of your organization from various sources.

![According to GHG protocol, scope 1 direct emissions include company facilities and company vehicles. Scope 2 emissions include purchased electricity and heating and cooling for own use. Scope 3 emissions include leased assets, transportation and distribution, purchased goods and services, fuel, business travel, employee commuting, and more. Source: GHG Protocol (2013).](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/scopes_ghg_protocol.png)

## Scope 1 GHG Emissions

In Net Zero Cloud, you can calculate scope 1 emissions, which are direct GHG emissions from assets that your organization owns or operationally controls.

Examples:

- Onsite natural gas combustion in own buildings
- Direct fuel use such as from heating oil in generators
- Refrigerant leaks in own buildings
- Fuel use for corporate private jet travel
- Fuel use for corporate shuttles

## Scope 2 GHG Emissions

In Net Zero Cloud, you can calculate scope 2 emissions, which are indirect emissions from the use of purchased or acquired electricity, steam, heat, or cooling that your organization consumes.

Examples:

- Electricity use at leased offices and data centers
- Steam use at leased facilities
- Refrigerant leaks at leased facilities

## Scope 3 GHG Emissions

In Net Zero Cloud, you can calculate scope 3 emissions, which are emissions from sources owned or controlled by other entities in your organization's value chain that are excluded from scope 2 emissions. Scope 3 emissions are categorized into distinct categories.

- Upstream emissions, which are indirect emissions related to purchased or acquired goods and services.
    
    - Category 1 Purchased goods and services
    - Category 2 Capital goods
    - Category 3 Fuel- and energy-related activities (not included in scope 1 or scope 2)
    - Category 4 Upstream transportation and distribution
    - Category 5 Waste generated in operations
    - Category 6 Business travel
    - Category 7 Employee commuting
    - Category 8 Upstream leased assets
- Downstream emissions, which are indirect emissions related to sold goods and services.
    
    - Category 9 Downstream transportation and distribution
    - Category 10 Processing of sold products
    - Category 11 Use of sold products
    - Category 12 End-of-life treatment of sold products
    - Category 13 Downstream leased assets
    - Category 14 Franchises
    - Category 15 Investments

Use Net Zero Cloud to manually enter supplemental scope 1 emissions, scope 2 market emissions, scope 2 location emissions, and scope 3 emissions on all energy use record and carbon footprint record types. Manually enter supplemental emissions to adjust emissions inputs for factors that aren’t explicitly delineated on those record types. You can also use Flow Builder to populate data into these supplemental fields based on custom calculations. Negative values are accepted in all supplemental fields.