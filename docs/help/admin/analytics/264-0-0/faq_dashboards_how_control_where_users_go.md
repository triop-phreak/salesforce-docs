---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c28cac2696259e0c585c76900914b4bade62fd387e28309d8339aeaccfaab16c
title: Choose Where Users Go When Clicking a Dashboard Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/faq_dashboards_how_control_where_users_go.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.faq_dashboards_how_control_where_users_go.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 746335d32cd9f1590903fe8f2b376383a101136ab968ed24e3faa33b0ecc847e
description: You can edit a dashboard component so that when users click the component, they can drill down to the source report, filtered report, record detail page, or other URL.
products:
  - Cross Cloud
release: "264"
---
# Choose Where Users Go When Clicking a Dashboard Component

You can edit a dashboard component so that when users click the component, they can drill down to the source report, filtered report, record detail page, or other URL.

Edit a component and set the Drill Down to option on the Component Data tab. Choose one of these options.

- Source Report—Takes the user to the full source report for the dashboard component.
- Filtered Source Report—When users click individual groups, X-axis values, or legend entries, they are taken to the source report filtered by what they clicked.
    
    For example, if you had a stacked vertical column chart of opportunities grouped by stage, with months as the X-axis, you could click an individual stage in a bar, a month on the X-axis, or a legend entry for a stage to drill down to the filtered source report. (Not available for gauges, metrics, or tables.)
- Record Detail Page—When users click chart or table elements, axis values, or legend entries, they are taken to the detail page for that record. You can only choose this option for tables and charts that use a source report grouped by record name, record owner, or feed post. (Not available for gauges or metrics.)
- Other URL—Takes the user to the URL that you specify. You can't add URLs that begin with “mailto:” or “javascript:” to dashboard components.