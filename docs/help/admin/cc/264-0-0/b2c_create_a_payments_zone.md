---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4aa32f0b242e4c51294c6fe1ab5ecdffccfcd9f83dfa33f3edd7e69655f8a88
title: Create a Payment Zone for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_create_a_payments_zone.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_create_a_payments_zone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08aa8c2bea49787175d2adcd00db732041682f1165252999923a76cca58a2e38
description: Create a payment zone and assign one or more currencies and countries to it.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Payment Zone for B2C Commerce

Create a payment zone and assign one or more currencies and countries to it.

To configure a payment zone for specific geographic regions, specify currencies and countries for the zone. If there’s no payment zone suitable for shoppers in a specific region, the merchant account uses the default payment zone, which supports any currency and country. Alternatively, create a payment zone that supports any currency and country. The payment zone that you create takes precedence over the default payment zone. The merchant account needs to match the region where you want to do business.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Site** | **Global Preferences** | **Payment Zones**.
2. Click **New**.
3. Enter a name for the payment zone.
4. Select at least one currency and country for the payment zone.
5. Click **Create**.