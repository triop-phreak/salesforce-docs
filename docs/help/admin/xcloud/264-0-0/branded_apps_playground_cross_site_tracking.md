---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e80212e05a4f06183ebe67a0d2a5660a2d3597408a6e0b1c05ad10cee83e7d84
title: Enable Cross-Website Tracking for the Publisher Playground App (iOS)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_playground_cross_site_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_playground_cross_site_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f0d51c71ccc2242e04c22c1c965132449d8809621d4f24d4f217249460f8be7
description: With iOS 14, Apple placed additional tracking restrictions on third-party applications. These tracking restrictions can prevent your custom web content from appearing in the Publisher Playground app.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Enable Cross-Website Tracking for the Publisher Playground App (iOS)

With iOS 14, Apple placed additional tracking restrictions on third-party applications. These tracking restrictions can prevent your custom web content from appearing in the Publisher Playground app.

These configurations can be affected.

- Visualforce pages
- Third-party content rendered via Canvas, or custom Lightning components using <iframe>
- Third-party applications using cookies, sessionStorage, or localStorage

To unblock third-party content in the Publisher Playground app on iOS, go to **Settings** | **Publisher Playground**, and turn on **Allow Cross-Website Tracking**.

![Enable cross website tracking](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_playground_cross_site_tracking.png)