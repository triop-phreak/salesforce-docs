---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 064a00151e6174824668a36892b3ea0d4c9c59cd46e7dd847794034f28b6df0e
title: Enable Cross-Website Tracking (iOS)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_exp_cross_site_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_cross_site_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa33d0f8915df7448c1a8a93b42afe136ce4fa06346ef6dc880ff1a5faa14a4e
description: With iOS 14, Apple placed additional tracking restrictions on third-party applications. These tracking restrictions can prevent your custom web content from appearing in your branded app.
products:
  - Experiences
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

![Enable cross site tracking](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_cross_site_tracking_ios.png)