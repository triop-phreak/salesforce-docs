---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6b7ba73250974abf76cec5b1d1940df49a1f54ecbf5a40135acf7b8cb624e40
title: Enable Multiple Currencies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/admin_enable_multicurrency.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.admin_enable_multicurrency.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d53f5775c21e93455908c57b41ee622d502e164de5ef4b402b5babc1543d2cf5
description: To use multiple currencies, turn on the feature.
products:
  - Sales Cloud
release: "264"
---
# Enable Multiple Currencies

To use multiple currencies, turn on the feature.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Starter</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

To enable multiple currencies:

1. Familiarize yourself with the [implications of enabling multiple currencies](https://help.salesforce.com/s/articleView?id=sales.admin_enable_multicurrency_implications.htm&release=264.0.0&type=5 "Enabling multiple currencies introduces permanent changes in your org. Before proceeding, be aware of these implications to ensure a smooth transition.").
2. In Setup, enter Company Information in the Quick Find box, then select **Company Information** and click **Edit**. Ensure that your selected currency locale is the default currency that you want to use for current and future records. Enable **Activate Multiple Currencies**, and then save your changes.

#### See Also

- [Considerations for Enabling Multiple Currencies](https://help.salesforce.com/s/articleView?id=sales.admin_enable_multicurrency_implications.htm&release=264.0.0&type=5 "Enabling multiple currencies introduces permanent changes in your org. Before proceeding, be aware of these implications to ensure a smooth transition.")
- [Manage Multiple Currencies](https://help.salesforce.com/s/articleView?id=sales.admin_currency.htm&release=264.0.0&type=5 "Give your sales team the ability to use multiple currencies in opportunities, forecasts, quotes, reports, and other data.")
- [About Advanced Currency Management](https://help.salesforce.com/s/articleView?id=sales.administration_about_advanced_currency_management.htm&release=264.0.0&type=5 "Advanced currency management allows you to manage dated exchange rates within opportunities using Salesforce. Dated exchange rates allow you to map a conversion rate to a specific date range.")