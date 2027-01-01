---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba850b7b6e5ed9d8b73d7c08b43a5f7d0bad336d9cf93b0335be8d86b567b037
title: Analytics Reporting Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_analytics_reporting_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_analytics_reporting_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fbe04348607a2d1c72217712e1ac30e15433d03a4e4b1458b2e37cd18c2a6bd7
description: Salesforce B2C Commerce provides robust storefront Analytics that can help make your storefront more successful.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Analytics Reporting Integration

Salesforce B2C Commerce provides robust storefront Analytics that can help make your storefront more successful.

To provide these Analytics, B2C Commerce records storefront events–for example, orders entered by consumers. We don’t record events outside of B2C Commerce, such as order cancellations, order modifications, or returns performed off-line. Storefront event data is collected using the [`isobject` tag](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-tagging-pages-for-data-collection.html#add-isobject-tags). Data for your realm is available in the [Reports & Dashboards](https://help.salesforce.com/s/articleView?id=cc.b2c_reports_and_dashboards.htm&release=264.0.0&type=5 "Use the B2C Commerce Reports & Dashboards tool to identify trends over time and to make smarter business decisions based on your B2C Commerce data. Data is available for dates after January 1, 2017.").

- **[Analytics Reporting Events](https://help.salesforce.com/s/articleView?id=cc.b2c_analytics_reporting_integration_events.htm&release=264.0.0&type=5)**  
    Salesforce B2C Commerce supports 2 Analytics reporting events.
- **[Analytics Reporting URL Patterns](https://help.salesforce.com/s/articleView?id=cc.b2c_analytics_reporting_integration_url_patterns.htm&release=264.0.0&type=5)**  
    Each Analytics event in B2C Commerce corresponds to a URL pattern. The pattern begins with a call to the ReportingEvent-Start endpoint, followed by a collection of URL parameters for each event. The Salesforce Reference Architecture (SFRA) and SGJC reference applications use different techniques to construct the URLs.
- **[Analytics Reporting Integration in Salesforce Reference Architecture (SFRA)](https://help.salesforce.com/s/articleView?id=cc.b2c_analytics_reporting_integration_sfra.htm&release=264.0.0&type=5)**  
    To record Analytics events in B2C Commerce SFRA, you construct the corresponding URL patterns by calling helper methods in the `reportingUrls.js` module. Each of these helper methods constructs URLs and returns an array of URLs. This array is then passed as a variable (`pdict.reportingURLs`) to the template `reportingUrls.isml`.
- **[Analytics Reporting Integration in SGJC](https://help.salesforce.com/s/articleView?id=cc.b2c_analytics_reporting_integration_sgjc.htm&release=264.0.0&type=5)**  
    To record Analytics events in SGJC, add certain templates to your application. These templates call B2C Commerce processes that capture the data and report on it via the Business Manager user interface.