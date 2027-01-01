---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3cff20f0e77b347651f963cfe6d929d5152f1e2eeac9cad198c4ec8606e50374
title: Do-Not-Track Impact on Reports & Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_reports_dashboards_tracking_preferences.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_reports_dashboards_tracking_preferences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b511f48c18f75232bd5154745639fb3387cce7feb28278913232ee7a04308498
description: When a shopper session doesn't allow tracking, Reports & Dashboards still records the visit and the order activity. Reports & Dashboards replaces shopper identifiers on that visit, so you can't tie the visit to a specific shopper.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Do-Not-Track Impact on Reports & Dashboards

When a shopper session doesn't allow tracking, Reports & Dashboards still records the visit and the order activity. Reports & Dashboards replaces shopper identifiers on that visit, so you can't tie the visit to a specific shopper.

B2C Commerce sets the `dw_dnt` cookie from the session `TrackingAllowed` value. Set the default in [Set Privacy Preferences for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_setting_privacy_preferences.htm&release=264.0.0&type=5 "When shoppers visit a Salesforce B2C Commerce storefront, connected systems can collect and process their behavior and personal data to enhance the shopper experience. However, some shoppers can decide that they don’t want the merchant to collect their personal information."). When any request in a visit doesn't allow tracking, Reports & Dashboards records the visit and replaces the shopper identifiers for the whole visit.

## Activity That Reports & Dashboards Still Records

Reports & Dashboards records the visit and the activity on that visit. Recorded activity includes page views, cart activity, checkout steps, orders, and revenue. Sales totals that you don't group or filter by new or returning customers include these orders.

## New and Returning Customers

Reports & Dashboards identifies a returning customer from the email address on the order. When tracking isn't allowed, Reports & Dashboards can't tell whether that shopper placed an earlier order. On the [Sales Dashboard](https://help.salesforce.com/s/articleView?id=cc.b2c_sales_dashboard.htm&release=264.0.0&type=5 "The B2C Commerce Sales dashboard shows sales metrics that you can filter to fit your analytic needs. The Sales dashboard includes a group of dashboards that show totals and averages for specific sales metrics. In addition, the dashboards include reports for new and returning customers, registered and unregistered customers, sites, devices, and traffic medium."), metrics that you group or filter by new or returning customers are less accurate. Metrics that you don't group or filter by new or returning customers include these orders.

## Shopper Journey

Cart and checkout events are still counted on the [Shopper Journey Dashboard](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_journey_dashboard.htm&release=264.0.0&type=5 "Use the B2C Commerce Reports & Dashboards Shopper Journey dashboard to evaluate how shoppers move from site visit to order conversion. The dashboard is available as a selection on the Traffic tab.").

## Einstein and Data Cloud

For Einstein features, see [B2C Commerce Einstein Privacy and Consent](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_privacy_and_consent.htm&release=264.0.0&type=5 "Set the default tracking preference for your site, and review how opting out of tracking changes each B2C Commerce Einstein feature."). Orders from shoppers who opt out of tracking are excluded from Data Cloud sales order tables. See [B2C Commerce Lakehouse Schema Reference](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_lakehouse_entity_tables.htm&release=264.0.0&type=5 "The B2C Commerce Data Lakehouse stores product catalog, customer, and sales order data in entity tables that use the ccdl_ prefix.").