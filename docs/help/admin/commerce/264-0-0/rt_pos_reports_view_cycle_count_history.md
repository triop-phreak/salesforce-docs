---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87f6ba324224db36180d73e1e742499bdd461224361456bfc8ad8f2145ce9bb4
title: Viewing Cycle Count History in the POS App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_reports_view_cycle_count_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_reports_view_cycle_count_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2801539ee60ff8e1a227e393f73f487a0abf131d2a2e0199103ff3f2728735ad
description: Create cycle counts, show the history of cycle counts, and get completed cycle count reports in the Point of Sale (POS) app.
products:
  - Commerce
release: "264"
---
# Viewing Cycle Count History in the POS App

Create cycle counts, show the history of cycle counts, and get completed cycle count reports in the Point of Sale (POS) app.

Prerequisites:

- Modern POS App Build: 6.3.4 or later
- [Supported POS Device](https://help.salesforce.com/s/articleView?id=commerce.rt_hw_supported.htm&release=264.0.0&type=5 "Point of Sale on iOS provides certified support for terminals, iPad stands, barcode scanners, printers, and cash drawers.")
- Offline Support: No

## Create Cycle Count History Deep Link

Cycle Count History is exposed in the Modern POS app with a deeplink. The deeplink can be launched from a layout or from the hamburger menu.

1. Open the deeplink picker (in a Layout or Hamburger Menu).
2. Select **Store Associate > Inventory Management**.
3. Select **History of Cycle Counts**.![The History of Cycle Counts deep link in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_cycle_count_deep_link.png)

## In App Usage

If you tap the **Cycle Count History** link in the app, a list of completed cycle counts shows. This list has different information about each cycle count.

![The Cycle Count History as seen in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_cycle_count_history_in_app.PNG)

To change the date range of the cycle counts displayed, the user ‌can access the date filter by tapping the calendar icon at the bottom of the screen. By default, the date filter shows cycle counts from the past 90 days (from 90 days before today to today). This is a rolling date range, so the **From Date** advances by one day each calendar day. The date picker opens on the **Custom** tab to reflect this default range. Cycle counts with dates in the future don't appear in the default view until the current date reaches them.

![Fintering the Cycle Count by date in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_cycle_count_by_date.jpeg)