---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47fd5b7b42b244f14d83fe9383a8e480d31000334a5dbf6783e26cb2126d7b4d
title: CSV File Format for Importing Efficiency Factor Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_analytics_whatif_import_efficiency_factor_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_whatif_import_efficiency_factor_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d012a213dfae028e15bffa6950a9dcdd736f16da77e8a5007069c8de10d9fad
description: Create a .csv file to use to import efficiency factor data into the Emission Forecasts and What-If Analysis dashboard.
products:
  - Net Zero
release: "264"
---
# CSV File Format for Importing Efficiency Factor Data

Create a .csv file to use to import efficiency factor data into the Emission Forecasts and What-If Analysis dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where <span>Net Zero Cloud</span> is enabled</td></tr></tbody></table>

Create a CSV file with the following column headers, in this order, and using the exact names provided.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/images/icon_note.png)

Note Column headers are case-sensitive, and column values vary based on the organization

 
| CSV Column Header | Description |
| --- | --- |
| Year | Indicates the year for which efficiency factor value is provided. |
| Level | Indicates the category for which the forecasted business metric is  provided. It can be the name of a company, business region, country, city, or asset. For example, San Francisco. |
| Emissions Activity | Indicates the emission activity for which the efficiency factor is provided. There are standard approximately 30 emission activities. For example, Business Travel. |
| Efficiency Factor | Indicates the value for the efficiency factor. |

Here’s a sample CSV for importing efficiency factor data.

```
Year,Level,EmissionsActivity,EfficiencyFactor
2022,Hyderabad,Scope 3 Business Travel,1
2023,Hyderabad,Scope 3 Business Travel,0.95
2024,Hyderabad,Scope 3 Business Travel,0.9
2022,San Francisco,Scope 3 Business Travel,1
2023,San Francisco,Scope 3 Business Travel,0.9
2024,San Francisco,Scope 3 Business Travel,0.8
2022,Others,Scope 3 Business Travel,1
2023,Others,Scope 3 Business Travel,1
2024,Others,Scope 3 Business Travel,1
2022,Hyderabad,Scope 3 Waste Generated in Operations,1
2023,Hyderabad,Scope 3 Waste Generated in Operations,0.9
2024,Hyderabad,Scope 3 Waste Generated in Operations,0.8
2022,San Francisco,Scope 3 Waste Generated in Operations,1
2023,San Francisco,Scope 3 Waste Generated in Operations,0.96
2024,San Francisco,Scope 3 Waste Generated in Operations,0.9
2022,Others,Scope 3 Waste Generated in Operations,1
2023,Others,Scope 3 Waste Generated in Operations,0.95
2024,Others,Scope 3 Waste Generated in Operations,0.9
```