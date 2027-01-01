---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc159de57f1c89179d13db88468ab5de7101ed3090ad73d2ea879c2663940a67
title: Dashboard Filter Examples
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboard_filters_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboard_filters_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b505e6945f151536b016edaa19e1d034a9e0f67d4aa8fe122b1b78dc4953e606
description: You can view dashboard data from different perspectives by applying filters. A single dashboard with well-chosen filters can do the work of several dashboards. When you apply a dashboard filter, the view is preserved. The next time you view the dashboard, the data is filtered in the same way. To provide the filtered dashboard view to others, you can create a URL to post or email.
products:
  - Cross Cloud
release: "264"
---
# Dashboard Filter Examples

You can view dashboard data from different perspectives by applying filters. A single dashboard with well-chosen filters can do the work of several dashboards. When you apply a dashboard filter, the view is preserved. The next time you view the dashboard, the data is filtered in the same way. To provide the filtered dashboard view to others, you can create a URL to post or email.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong> (View Only), <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

In Salesforce Classic, widgets are called components.

## Multiple Dashboard Views from a Single Source Report

This sales pipeline dashboard visualizes the data from an Opportunities source report. By including filters, this single dashboard can provide a personalized view for each member of the sales team. With the Opportunity Owner filter, the viewer can see the pipeline for each team member. Vertical sales managers can focus on prospects in a selected industry using the Industry filter. This one dashboard works for the entire sales organization.

![Sales Pipeline dashboard with filters on the Opportunity and Industry fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/dashboard_filter_sales_pipeline.png)

## Dashboard Filter with Relative Dates

To keep dashboard date filters current, use relative dates, such as next month or next week, instead of calendar dates. This dashboard includes a Close Date filter to focus on expected results for the next few months. Because the filter uses relative dates, it continues to work over time without requiring updates.

![Dashboard with relative date filter showing values for next 90 days and next month](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/dashboard_filter_relative_dates.png)

## Equivalent Fields and Different Filtering Results

Equivalent fields are derived from the same field on the underlying Salesforce object. By assigning different equivalent fields on a per component basis, you can affect the data that’s presented in a filtered dashboard.

This Sales Manager’s View dashboard is built from Cases and Opportunities source reports and includes an Account Name filter. The funnel chart is based on an Opportunity report. In the Opportunity object, Account Name has the equivalent fields Account Name, Parent Account, and Primary Partner.

![Dashboard builder showing equivalent fields for Account Name filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/dashboard_filter_values_component.png)

If Account Name is selected as the equivalent field for the filter, the funnel chart is filtered on the Account Name field when the filter is applied.

![Dashboard showing results with Account Name filter and Account Name equivalent field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/dashboard_filter_account_name.png)

If Parent Account is selected as the equivalent field and the same Account Name filter is applied, the funnel chart is filtered on the Parent Account field and the results are different.

![Dashboard showing results with Account Name filter and Parent Account equivalent field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/dashboard_filter_parent_account.png)