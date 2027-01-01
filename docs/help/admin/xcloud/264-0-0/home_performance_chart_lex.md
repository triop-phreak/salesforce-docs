---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e5e9793e6889f752e506723856544d455a37313a5e0762ac1b8c37c69aedf15
title: Track Your Sales Performance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/home_performance_chart_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.home_performance_chart_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 182c9d45135baca186f364f8b8d8d60ecd54c8894dbc898668ebcff7a6f75bd0
description: Track your sales performance or the performance of your sales team against a customizable sales goal with the performance chart on the Home page in Lightning Experience.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Track Your Sales Performance

Track your sales performance or the performance of your sales team against a customizable sales goal with the performance chart on the Home page in Lightning Experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

The performance chart displays data based on your sales team’s opportunities if you have an associated team. Otherwise, the chart displays opportunities you own. Only opportunities for the current sales quarter that are closed or open with a probability over 70% are displayed.

- Closed—The sum of your closed opportunities.
- Open (>70%)—The sum of your open opportunities with a probability over 70%. The blue line in the chart is the combined total of the closed opportunities and open opportunities with a probability over 70%.
- Goal—Your customizable sales goal for the quarter. This field is specific to the performance chart and has no impact on forecast quotas or any other type of goal. To set the goal, click ![Pencil icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/pencil_lex.png).

![Performance chart on home page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/home_performance_chart.png)

The chart aggregates data from all qualified opportunities. For example, the amount shown represents the aggregate amount from all qualified opportunities.

To see the closed and committed opportunity amounts for different dates, hover over the chart. If you hover over a date when an opportunity was closed or set to a probability over 70%, a blue dot appears. Clicking the dot opens a window that shows the details about the opportunities for that date.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note To show results in the opportunity details window, the chart first queries up to 2,000 qualified opportunities in the current sales quarter and sorts the results by closed date and the amount. From these results, the window shows up to 15 most relevant qualified opportunities. Due to this limitation, the opportunity details window sometimes doesn’t show any results for dates later in the quarter.

The performance chart isn’t refreshed automatically. To make sure you have the most up-to-date view of your sales performance, click ![refresh icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/bi_integrate_refreshjobs_icon.png).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note The performance chart isn’t compatible with custom fiscal years. If your org has custom fiscal years enabled, your admin can create custom reports and dashboards to display on the Home page.

#### See Also

- [Lightning Experience Home Permissions and Settings](https://help.salesforce.com/s/articleView?id=admin_home_lex.htm&language=en_US)
- [View Important Updates with the Assistant](https://help.salesforce.com/s/articleView?id=xcloud.home_assistant_lex.htm&release=264.0.0&type=5 "Use the Assistant on the Home page in Lightning Experience to view important updates over the course of your day.")