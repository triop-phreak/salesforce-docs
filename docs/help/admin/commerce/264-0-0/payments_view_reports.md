---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf06917dc02367de89588083a85d74b2f8f78f432f82ff2333dc3fc486ee672e
title: View Financial Activities from Payments Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/payments_view_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.payments_view_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8569acf80531c8a3fa9046b73269f69b826e169609a2c277d8c127300ae9ad91
description: To view payment activity related to your merchant account, Salesforce Payments provides reports. You can examine payment data in various combinations and share financial insights with others. You can choose which reports to display on the Payments app Home page. All reports are localized so that labels show in your org’s language. To automate payment operations, configure notifications for specific payments events.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# View Financial Activities from Payments Reports

To view payment activity related to your merchant account, Salesforce Payments provides reports. You can examine payment data in various combinations and share financial insights with others. You can choose which reports to display on the Payments app Home page. All reports are localized so that labels show in your org’s language. To automate payment operations, configure notifications for specific payments events.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.payments_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Payment transactions can generate report entries in the millions, which can exceed report limits. To limit the number of entries, create a custom report with filters. For example, you can filter by date, payment method, or status. For more information about creating reports and optimizing report performance, see [Reports and Dashboards](https://help.salesforce.com/s/articleView?id=analytics.analytics_overview.htm&type=5&language=en_US).

1. To choose which reports appear on the Home page, click the gear icon and select **Edit Page**.
    
    Add, remove, or replace a report component and save your changes.
2. To access only the Payments reports, select **Reports** dropdown menu from the Payments app, then open the Payments Reports folder. You can modify or copy and customize each report.
    
    To view reports based on sales channel activity, Order Management must be installed and configured on the same org as Payments.
    
    ![List of reports in payments reports folder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/payments/images/payments_reports_ootb_sample.png)

#### See Also

- [Improve Report Performance](https://help.salesforce.com/s/articleView?id=analytics.improving_report_performance.htm&type=5&language=en_US)