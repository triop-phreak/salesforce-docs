---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d14f82cd77557bf14c1581c8ad9b73f438095d8d8c782460babf5e2f38e68aae
title: Track Changes Over Time with Historical Trend Reporting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_historical_concepts.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_historical_concepts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2725ddcf8cdb3100695ec8b0d0e45ddd58114fa03dbb1fb14e00e1e56907120f
description: Historical trend reporting uses a special custom report type designed to highlight changes between five snapshot dates, such as five business days or five business weeks. You can visually represent the data changes in charts and on dashboards.
products:
  - Cross Cloud
release: "264"
---
# Track Changes Over Time with Historical Trend Reporting

Historical trend reporting uses a special custom report type designed to highlight changes between five snapshot dates, such as five business days or five business weeks. You can visually represent the data changes in charts and on dashboards.

For organizations created in Winter ’14 and thereafter, historical trend reporting is activated by default. If your organization is older than that, you must activate historical trend reporting in the Setup menu.

Salesforce retains historical data for the previous three months, plus the current month. (The amount of historical data you can work with in practice depends on your organization’s data design and use patterns.) You can select up to five date snapshots in that span to compare, using up to four historical filters.

Longer durations than days or weeks are not recommended. They may result in reports timing out and not returning. For small organizations with fewer records, month-to-month trend reporting may work, but this is not what historical trend reporting is designed for.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note Historical trend reports are also called historical tracking reports.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_tip.png)

Tip You can also create and customize historical trend reporting reports via the Metadata API and the Reports and Dashboards REST API.

- **[Track Changes in Your Sales Pipeline](https://help.salesforce.com/s/articleView?id=analytics.reports_historical_opportunities.htm&release=264.0.0&type=5)**  
    A historical report can help you monitor your company’s sales pipeline to make sure it contains enough activity to meet current and future sales goals. For example, focus on deals whose value grew or shrank in the last three months, or deals that moved into or out of a given target period.
- **[See How Forecast Amounts Have Changed](https://help.salesforce.com/s/articleView?id=analytics.reports_historical_forecast.htm&release=264.0.0&type=5)**  
    Let's build a historical report, in matrix format, of the amounts your team members have assigned to each forecast category. Changes in those amounts can reveal how accurately your team is forecasting.
- **[Track History for Cases](https://help.salesforce.com/s/articleView?id=analytics.reports_historical_case.htm&release=264.0.0&type=5)**  
    Monitor activity across cases and identify your case status changes in the last three months of a case’s life cycle.
- **[Limitations on Historical Trend Reporting](https://help.salesforce.com/s/articleView?id=analytics.reports_historical_limits.htm&release=264.0.0&type=5)**  
    Historical trending in Salesforce is subject to certain limits on the time during which data is tracked, the number of rows of data, and the fields and objects you can track. These limits are designed to restrict the data set so that reports return data quickly.
- **[Filter Historical Report Data](https://help.salesforce.com/s/articleView?id=analytics.reports_historical_filter.htm&release=264.0.0&type=5)**  
    When you filter on a historical field in a historical trending report, you specify a past date or date range in addition to an operator and value. Results are returned if the filter criteria are true during the historical date range.