---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28f37c5a613f855720a99e597d06ef45606b8c728251146a1904dbbbfc59a281
title: Key Performance Indicators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_analytics_water_management_dashboard_kpis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_analytics_water_management_dashboard_kpis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fedf3cba8e9c589bd947576f89edec1cbc70beeb0112de45ee177269001cd563
description: Learn the definitions and calculations of key metrics shown in the Water Management dashboard.
products:
  - Net Zero
release: "264"
---
# Key Performance Indicators

Learn the definitions and calculations of key metrics shown in the Water Management dashboard.

  
| METRIC | DESCRIPTION | CALCULATION |
| --- | --- | --- |
| Water Risk | Average overall water risk for a specific country and duration. | Average of all Overall Water Risk for the duration and the countryFilters: Country and Environmental Risk.RiskType=Water |
| Water Stress | Average baseline water stress for a specific country and duration. | Average of all Baseline Water Stress for the duration and the country.Filters: Country and Environmental Risk.RiskType=Water |
| Business Quantified Risk | Average quantified risk specific to business operations for a given country and duration. | Average of all Business Quantified Risk for the duration and the country.Filters: Country and Environmental Risk.RiskType=Water |
| Water Consumption | Total quantity of water consumed, measured in cubic meters (m3), for a specified duration and country. | Sum of Quantity(m3) for the duration and country.Filters:CountryActivity type= Consumption |
| Water Withdrawal | Total quantity of water withdrawn, measured in cubic meters (m3), for a specified duration and country. | Sum of Quantity(m3) for the duration and country.Filters:CountryActivity type= Withdrawal |
| Water Discharge | Total quantity of water discharged, measured in cubic meters (m3), for a specified duration and country. | Sum of Quantity(m3) for the duration and countryFilters:CountryActivity type= Discharge |
| Water treated in m3 grouped by Treatment Type | Total quantity of water treated, measured in cubic meters (m3), grouped by treatment type. | Sum of the treated water quantity (m3)Filters:Treatment Type= empty |
| Water Intensity | Ratio of water withdrawn, consumed, or discharged to the total floor area, employee count, or units manufactured. | Water (withdrawn, consumed or discharged)/Total Floor Area or Employee Count or Units Manufactured |