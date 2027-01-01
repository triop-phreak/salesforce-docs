---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a789fbb322ac4ced91813c6ab85e2b2f5b330e8b6be97b8ca9820a0907115984
title: Key Performance Indicators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_analytics_business_travel_impact_dashboard_kpis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_analytics_business_travel_impact_dashboard_kpis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76792ab9adb7fc0589944f58e040578c9306c34548b237cd66e328fd975b0370
description: Learn the definitions and calculations of key metrics shown in the Business Travel Impact dashboard.
products:
  - Net Zero
release: "264"
---
# Key Performance Indicators

Learn the definitions and calculations of key metrics shown in the Business Travel Impact dashboard.

  
| METRIC | DESCRIPTION | CALCULATION |
| --- | --- | --- |
| Emissions from Travel (tCO2e) | Total carbon emissions from various forms of travel, including air, land, or sea transportation. | SUM(Scope 1 Emissions (tCO2e)) +SUM(Scope 3 Emissions (tCO2e));filter by RecordType.Name in \["Air Travel", "Ground Travel", "Hotel Stay", "Private Jet", "Rental Car"\];group by RecordType.Name |
| Business Travel Emissions (Miles) by Employee Location | Carbon emissions from business travel based on distance traveled, categorized by the employee's location. | SUM(Air Travel Distance (Miles)) + SUM (Ground Travel Distance (Miles));SUM(Scope 1 Emissions (tCO2e)) + SUM(Scope 3 Emissions (tCO2e));group by CountryCode.Country\_Code\_3\_digit; |
| Emissions by Cost Center | Carbon emissions based on cost centers within an organization. | SUM(Scope 1 Emissions (tCO2e)) + SUM(Scope 3 Emissions (tCO2e));filter by RecordTypeName.Name in \["Air Travel", "Ground Travel", "Hotel Stay", "Private Jet", "Rental Car"\];group by RecordType.Name, Cost Center |
| Business Travel Emissions (tCO2e) MoM | Monthly measurement of carbon emissions resulting from business travel. | SUM(Scope 1 Emissions (tCO2e)) + SUM(Scope 3 Emissions (tCO2e));filter by RecordTypeName.Name in \["Air Travel", "Ground Travel", "Hotel Stay", "Private Jet", "Rental Car"\];group by Report Start Date (Y-M) |
| Emissions from Ground Travel (tCO2e) | Carbon emissions generated from ground transportation, such as cars, trains, or buses. | SUM(Scope 3 Emissions (tCO2e));filter by RecordType.Name in \["Ground Travel", "Rental Car"\];group by Expense Type |
| Business Travel Emissions by Vendor Type | Carbon emissions from business travel based on different vendor types or service providers used for transportation. | SUM(Scope 1 Emissions (tCO2e)) + SUM(Scope 3 Emissions (tCO2e));filter by RecordTypeName.Name in \["Air Travel", "Ground Travel", "Hotel Stay", "Private Jet", "Rental Car"\];group by Vendor Name |
| Business Travel Emissions (tCO2e) MoM | Monthly carbon emissions from business travel. | SUM(Scope 1 Emissions (tCO2e)) + SUM(Scope 3 Emissions (tCO2e));filter by RecordTypeName.Name in \["Air Travel", "Ground Travel", "Hotel Stay", "Private Jet", "Rental Car"\];group by Report Start Date (Y-M) |
| Business Travel Emissions (Kilometers) by Employee Location | Carbon emissions from business travel, based on the location of employees and measured in kilometers traveled. | (SUM(Air Travel Distance (Miles)) + SUM (Ground Travel Distance (Miles))) \* 1.60934;SUM(Scope 1 Emissions (tCO2e)) + SUM(Scope 3 Emissions (tCO2e));group by CountryCode.Country\_Code\_3\_digit; |