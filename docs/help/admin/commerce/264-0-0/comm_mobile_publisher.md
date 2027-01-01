---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: daf8602f5ed836eb245dbc6749218bf87bfcfaaa582b383e40dff9c8668d0b67
title: Publish Your B2B Store as a Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_mobile_publisher.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_mobile_publisher.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ba58fa7b8956e5b1786735eacbc03fd01b6f2021da4a1d1706b383d812621d9
description: Transform your LWR-based B2B store into a branded, native mobile app for Apple and Google Play. Using Mobile Publisher for Experience Cloud, you can offer buyers a secure mobile experience featuring push notifications, biometric login, and streamlined purchasing.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Publish Your B2B Store as a Mobile App

Transform your LWR-based B2B store into a branded, native mobile app for Apple and Google Play. Using Mobile Publisher for Experience Cloud, you can offer buyers a secure mobile experience featuring push notifications, biometric login, and streamlined purchasing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Review the information in this topic and then follow the step-by-step instructions in [Mobile Publisher for Experience Cloud](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_cloud.htm&type=5&language=en_US).

## Prerequisites for Using Mobile Publisher

Make sure that:

- Your store is built on Experience Cloud using Lightning Web Runtime (LWR).
- You have permission to access Mobile Publisher. If you don't have access, contact your Salesforce account executive.
- You have an Apple Developer account (iOS) or a Google Play Developer account (Android).
- You have app assets including icons and images in the pixel formats required by Mobile Publisher. See [Prepare your App's Information](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_prepare_assets_commun.htm&type=5&language=en_US).

## Configuration Specifics

When you create your app, select the **LWR Site** option and provide the buyer-facing store URL. The mobile app renders your existing LWR store, so buyers get a consistent experience across web and mobile.

## Known Issues

These issues were observed on some mobile devices:

- The product configurator window doesn't display correctly.
- Some form fields such as date pickers show alignment issues.

## App Generation Time

After you submit your app configuration, app generation typically takes about one week. You receive a notification when the app is ready for testing in TestFlight (iOS) or internal testing (Android).

#### See Also

- [Mobile Publisher for Experience Cloud](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_cloud.htm&language=en_US)