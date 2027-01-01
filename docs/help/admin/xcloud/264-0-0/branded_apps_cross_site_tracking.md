---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca1c7a0fbb3bdde5d12ecd0a91dddbbf386318e38d03bbde9c2ed4a5f07135d0
title: Enable Cross-Website Tracking (iOS)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_cross_site_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_cross_site_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f44fc11804b6a1148abf01c43fe0355d8b4c86f0d8ea133f25aaf562e9af5860
description: With iOS 14, Apple placed additional tracking restrictions on third-party applications. These tracking restrictions can prevent your custom web content from appearing in your branded app.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Enable Cross-Website Tracking (iOS)

With iOS 14, Apple placed additional tracking restrictions on third-party applications. These tracking restrictions can prevent your custom web content from appearing in your branded app.

These configurations can be affected.

- Visualforce pages
- Third-party content rendered via Canvas, or custom Lightning components using <iframe>
- Third-party applications using cookies, sessionStorage, or localStorage

To unblock third-party content for your branded app on iOS, go to **Settings** | **Your App Name**, and turn on **Allow Cross-Website Tracking**.

![Enable cross site tracking](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/mysalesforce/images/branded_apps_cross_site_tracking_ios.png)