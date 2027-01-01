---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d00fb6dc3ef5c54ac48132aa1a7dc8820398588898a8b4865acb17ca0eaeea1a
title: Point of Sale Version 11.8.1
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_pos_11_8_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_11_8_1.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21258513c7846c23ee9db6cc05fdb4d87b91a9c26ca6979988a36e639c5dc9ba
description: The 11.8 release occurs between March 23 and March 31, 2026.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Point of Sale Version 11.8.1

The 11.8 release occurs between March 23 and March 31, 2026.

Here are the latest features and updates happening this month with our 11.8.1 release.

Version 11.8.1 is available to test March 23, 2026. ABM Date: March 31, 2026.

Your testing team may find the available version 11.8.1 (27585) available to test in their TestFlight application.

- **[Manage Mixed Ownership Stores with Franchise Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_franchise_management.htm&release=260&type=5)**  
    Link your stores to franchise groups for organized corporate and franchise store management. This setup helps you support mixed ownership models and manage both store types within the same retail environment.
- **[Prevent Store Closure Failures with Time Zone Checks](https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_timezone_checks.htm&release=260&type=5)**  
    Keep your store operations running smoothly by requiring time zone consistency between your POS devices and store location. If the device time zone doesn’t match your store’s time zone you can now block device logins. Previously, cross-time zone logins created business date mismatches that permanently blocked daily store closures and disrupted operations.
- **[Process Fulfillment Orders in Bulk with Wave Picking](https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_fulfillment_wave_picking.htm&release=260&type=5)**  
    Process up to 10 orders in a single trip by grouping product quantities across multiple orders into one picklist. Instead of picking items order by order, you can pick everything at once, reduce store travel time, and help high-volume stores stay on schedule.
- **[Simplify Transactions with Calculation-Driven Rounding for All Currencies](https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_currency_rounding.htm&release=260&type=5)**  
    Process cash payments and international orders compliantly. Salesforce POS supports calculation-driven rounding for zero and two-decimal currencies recognized by the International Organization for Standardization 4217. Rounding rules apply at the final sales calculation step, ensuring precise transaction totals and consistent sales and tax reports.