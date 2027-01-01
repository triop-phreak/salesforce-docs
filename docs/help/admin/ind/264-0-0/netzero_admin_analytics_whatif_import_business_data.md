---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d906703ad14ecd7951ae27743d573aaca463ee420d494a1420592bfaecc5e959
title: CSV File Format for Importing Business Metrics Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_analytics_whatif_import_business_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_whatif_import_business_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1cb58fc9207ce3390bcde18daeaf34a9e911ad0924ba6a6a7f6fff6afca69c28
description: Create a .csv file to import business metrics data into the Emission Forecasts and What-If Analysis dashboard.
products:
  - Net Zero
release: "264"
---
# CSV File Format for Importing Business Metrics Data

Create a .csv file to import business metrics data into the Emission Forecasts and What-If Analysis dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where <span>Net Zero Cloud</span> is enabled</td></tr></tbody></table>

Create a CSV file with the following column headers, in this order, and using the exact names provided.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/images/icon_note.png)

Note Column headers are case-sensitive, and column values vary depending on the organization.

 
| CSV Column Header | Description |
| --- | --- |
| Year | Indicates the year for which the forecasted value is provided. |
| Level | Indicates the category for which the forecasted business metric is provided. The level can be a company name, business region, country, city, or asset. |
| Business Metrics Name | Indicates the business metric for which the forecasted value is provided, such as Total Floor Area (sqft), Headcount, Procurement Spend, or Revenue. |
| Business Metrics Value | Indicates the value for the given business metric. |

Here’s a sample CSV for importing business metrics data.

```
Year,Level,BusinessMetricsName,BusinessMetricsValue
2022,Hyderabad,Total Floor Area (sqft),1000
2023,Hyderabad,Total Floor Area (sqft),2000
2024,Hyderabad,Total Floor Area (sqft),3000
2022,San Francisco,Total Floor Area (sqft),2000
2023,San Francisco,Total Floor Area (sqft),4000
2024,San Francisco,Total Floor Area (sqft),6000
2022,Others,Total Floor Area (sqft),3000
2023,Others,Total Floor Area (sqft),6000
2024,Others,Total Floor Area (sqft),9000
2022,Hyderabad,Headcount,50000
2023,Hyderabad,Headcount,70000
2024,Hyderabad,Headcount,85000
2022,San Francisco,Headcount,75000
2023,San Francisco,Headcount,105000
2024,San Francisco,Headcount,127500
2022,Others,Headcount,50000
2023,Others,Headcount,70000
2024,Others,Headcount,85000
2022,Others,Procurement Spend,20000
2023,Others,Procurement Spend,25000
2024,Others,Procurement Spend,35000
2022,Others,Revenue,500000
2023,Others,Revenue,700000
2024,Others,Revenue,850000
```