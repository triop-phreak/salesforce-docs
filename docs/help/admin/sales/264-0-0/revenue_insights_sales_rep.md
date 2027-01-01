---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e5799e95397983aa43e96f0c4f61d0d55997d92e6f9dc147ab19fb6f5b4e959
title: Sales Rep Command Center Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/revenue_insights_sales_rep.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.revenue_insights_sales_rep.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d201913d0cae2257b980e3c4ee864332927c6e50100e9d9a159940d13adc1f84
description: Get all the details you need for sales success from the Sales Rep Command Center. You can see whether you’re aligned to meet your quotas, which opportunities are stuck, and overdue activities. You can also see step progression, and amount changes.
products:
  - Sales Cloud
release: "264"
---
# Sales Rep Command Center Dashboard

Get all the details you need for sales success from the Sales Rep Command Center. You can see whether you’re aligned to meet your quotas, which opportunities are stuck, and overdue activities. You can also see step progression, and amount changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales and Government Cloud Plus for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions</td></tr></tbody></table>

In the Sales Rep Command Center, Sales reps immediately see if they’re on track (1). You can view stuck opportunities (2), overdue activities (3), step progression (4), and amount changes (5). Choose between the Performance Trend dashboard and the Pipeline Overview dashboard (6). Use the “What If” Calculator to see how adding revenue affects the sales outcome. By default the calculator values are set 0 through 100,000 in increments of 1000, but you can adjust the values in the widget to suit your needs (7).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_note.png)

Note By default, the dashboard shows stuck opportunities, overdue activities, step progression, and amount changes in the highlights. However, you can modify the widgets to show different metrics.

![View Account Discovery dashboards](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/sales_pipe_visibility/images/revenue_intelligence/Rev_insights_sales_command.png)

## KPI Calculations for on and off Track Metrics

The On and Off Track chart shows the following metrics:

- **Closed Won**: The total amount of all Closed Won Opportunities.
- **Gap to Quota**: Quota minus Closed Won.
- **Commit**: The total amount of all Open Opportunities where the Forecast Category is equal to Commit.
- **Best Case**: Open Opportunities where the Forecast Category is Best Case.

## KPI Calculations for Sales Stage Metrics:

The following calculations are for sales stage metrics:

- **No Activity**: This metric can be one of two measures. No recent activity (Open opportunities with no activity in the last fourteen days), or No upcoming activity (Open opportunities with no activities scheduled in the future from today.)
- **No Next Step**: Open Opportunities where the Next Step field is blank.
- **Stuck in Stage**: Opportunities that have been in the same stage for more than fourteen days longer than the average days in the stage.

## KPI Calculations for Opportunity Changes.

The Opportunity Changes metrics are calculated in the following way:

- **Amount**: Open Opportunities where the Amount field has changes in the last seven days.
- **Close Date**: Open Opportunities where the Close Date field has changes in the last seven days.
- **Forecast Category**: Open Opportunities where the Forecast Category field has changes in the last seven days.
- **New**: Open Opportunities that have been created in the last seven days.
- **Lost**: Closed Lost Opportunities in the last seven days.

## KPI Calculations for Top Open Opportunities

The Top Open Opportunities are calculated in the following ways:

- **Commit**: Open Opportunities where the Forecast Category is Commit.
- **Most Likely**: Open Opportunities where Forecast Category is Most Likely.
- **Best case**: Open Opportunities where the Forecast Category is Best Case.
- **Pipeline**: Pipeline:Open Opportunities where the Forecast Category is Pipeline.