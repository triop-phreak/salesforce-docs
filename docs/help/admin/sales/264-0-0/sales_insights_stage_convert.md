---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02f0718857b35841fb24924e43e6e22d671fb1d8fe8ded7f039806cca9fd01b7
title: Sales Insights Sales Stage Conversion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_insights_stage_convert.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_insights_stage_convert.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9eddb6aae1948952ed132b0ab14bfba9199cb8cb85043ef5f11d533b910c29a4
description: Dive into the details of your pipeline using stage conversion analysis. You can answer questions such as, how is our conversion efficiency, and where could we do better? You can see what percentage of pipeline progressed to close from this stage on the same day of this last period. You can understand what is the average conversion rate for open opportunities for the selected stage.
products:
  - Sales Cloud
release: "264"
---
# Sales Insights Sales Stage Conversion

Dive into the details of your pipeline using stage conversion analysis. You can answer questions such as, how is our conversion efficiency, and where could we do better? You can see what percentage of pipeline progressed to close from this stage on the same day of this last period. You can understand what is the average conversion rate for open opportunities for the selected stage.

From the top of the dashboard, select from the filters to narrow the scope of the analysis.

- **Account Name**: Account names related to opportunities in the dashboard
- **Account Type**: Customer or Prospect.
- **Opportunity Type**: Existing Business, New Business, Renewal.
- **Opportunity Stage**: Names in the standard StageName field in the Opportunities object.
- **Team Member**: Names of opportunity owners. It can include inactive users or users who don’t own any deals in the selected period.
- **Time Period**: Filter by standard or custom time periods.

 
| KPI | CALCULATION |
| --- | --- |
| Opportunity Count | Number of Opportunities during the time period, with percent change since last week. |
| Win Rate | Comparison of Closed Won Opportunities to Closed Opportunities (including both won and lost). |
| Closed Won | Total amount of all Closed Won Opportunities. |

  
| Chart | Chart Type | Description |
| --- | --- | --- |
| How Consistently Is Our Conversion Efficiency Scaling with Volume? | Three vertical bar charts | Compare Close Dates across Opportunity Count, Win Rate, and Average Closed Won. |
| Where Are We Losing the Most Time in the Sales Cycle? | Funnel | For each stage, compare sum of days in stage with average days in stage. |
| Opportunities by Country or State/Province | Horizontal bar | Count of opportunities by region. |
| Opportunities by Product | Horizontal bar | Count of opportunities by products. |
| Opportunities by Industry | Horizontal bar | Count of Opportunities by industries. |
| Opportunity Details | Table | Detailed list of opportunities with their stages and amounts. From the entries in the table, you can open Salesforce records. |
| Opportunity Stage | Stacked bar | Stage by opportunity type by number of opportunities. |