---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3109671d551c2a5eeaf74078a7c15b34eed83dffca2af876edfa7ae0bbfd6658
title: Access Quotes Report in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_reports_quotes_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_quotes_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd818ab118c51b81006b330659e6553da25e87887f3232701f45c457d8dc7bc5
description: Track created and converted quotes to gain a snapshot of store performance or compare associate metrics.
products:
  - Commerce
release: "264"
---
# Access Quotes Report in Point of Sale

Track created and converted quotes to gain a snapshot of store performance or compare associate metrics.

This report can be viewed on the POS app by configuring a deep link. The same data is also available in the CMS as a report across all of the merchant’s stores.

Prerequisites:

- Modern POS App Build: 10.3.1 or greater
- Platform Support: iPhone & iPad
- Offline Support: no

## Access Quotes Report in POS App

Access the Quotes Report in the Point of Sale (POS) app to view metrics for the current day.

The report can be accessed in the app by configuring a deep link in CMS:

1. Edit a layout, hamburger menu, or tab.
2. Using the deep link picker, go to **Reporting > Quotes Report**.
3. Set and save your changes.

On the POS app, tap the Quotes Report deep link . By default, the report will show metrics for the current day. Tap the filter icon towards the bottom of the report to specify a date range. At the top of the report, you will see store-level totals for the quote-related metrics. Below the totals, you will find metrics for each associate at the current store, along with their associate ID and associate name.

For descriptions and details of each metric shown, refer to the [Metrics](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_quotes_report.htm&release=264.0.0&type=5 "Track created and converted quotes to gain a snapshot of store performance or compare associate metrics.") section.

## Access Quotes Report in Point of Sale CMS

View and analyze quote metrics across stores or associates.

The report can be accessed in CMS by going to **Store Management > Reporting and Analytics > Quotes Report**. You can filter the report by store ID, associate ID, and date range. Additionally, you have the flexibility to group the search results by store or associate.

If the report is grouped by store, it’ll show the data aggregated at the level of each store, allowing you to compare the quote metrics across stores. Likewise, if the report is grouped by associate, it’ll show the quote data aggregated at the associate level. Lastly, you can view merchant-level totals by applying no grouping.

### Metrics

These metrics are shown in the report:

- **Created**: number of quotes created
- **Created Amount**: monetary value of the quotes created
- **Converted**: Number of quotes that converted
- **Converted Amount**: Monetary value of the quotes that converted

Conversion refers to a quote resulting in a sale. The amount of money quoted is reported as gross sales after discounts. This is the product price, adjusted for any discounts, and multiplied by the number of orders for the period. Finally, the metrics reported for quotes created and converted aren't based on a group of quotes. This means that the changed quotes reported for the chosen period aren't always the same quotes that were made in that period.