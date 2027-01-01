---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42b557a1087797d4e6cb4582c71625d69d8bad2bcbc19a40d4bdaa63ef914582
title: eCDN Zone Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configure_zone_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configure_zone_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c39ebfbd9294f5d41fd711586b3c6ab4bd66579ba5cd36a668df99e2d4a9c101
description: Get notified when eCDN events on your B2C Commerce storefront that matter to you happen, such as a Logpush job failure on a PCI-bound zone, a security incident, or a configuration change, without having to watch dashboards. The Notifications tab on the Configure Zone screen lets you configure webhook destinations and wire them up to one or more zones.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# eCDN Zone Notifications

Get notified when eCDN events on your B2C Commerce storefront that matter to you happen, such as a Logpush job failure on a PCI-bound zone, a security incident, or a configuration change, without having to watch dashboards. The Notifications tab on the Configure Zone screen lets you configure webhook destinations and wire them up to one or more zones.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Notifications aren't available on SCAPI zones. See [SCAPI Zone Support for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_scapi_zone.htm&release=264.0.0&type=5 "A SCAPI zone is the Salesforce-managed eCDN zone that fronts Salesforce Commerce API (SCAPI) traffic. Starting with B2C Commerce 26.10, the Production instance includes a subset of eCDN security controls and analytics for this zone in Business Manager and the CDN API, with no support case required.").

## How eCDN Notifications Work

The Notifications tab is split into two sections.

- **Destinations**: Webhook endpoints that receive notification payloads, such as a Slack incoming webhook or a custom HTTPS endpoint.
- **Notifications**: Notification rules that bind a destination to one or more zones and toggle delivery on or off.

A destination is reusable across multiple notification rules and across zones. Register it once in the Destinations table, then reference it from any number of Notifications rows.

![Notifications tab showing Destinations and Notifications sections](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_ecdn_configure_zone_notifications.png)

After you configure notification rules, eCDN sends runtime event notifications to the selected destinations for each enabled zone. Common use cases include PCI compliance alerts, security events, and configuration drift detection.

For the other controls on the Configure Zone screen, see [eCDN Zone Settings in Business Manager](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_a_zone.htm&release=264.0.0&type=5 "Use the Configure Zone screen in Business Manager to manage settings for an embedded CDN (eCDN) zone for B2C Commerce, including certificates, security rules, performance, custom pages, notifications, and logs.").

## The Notifications Tab Isn't Showing

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The Notifications tab is part of the new LWC Configure Zone screen. If you're on the legacy interface, switch to the new screen through your usual Business Manager navigation. If the tab still doesn't appear, contact your B2C Commerce administrator. The new LWC pages are rolled out per realm and might not yet be enabled for your instance.

- **[Create a Notification Destination](https://help.salesforce.com/s/articleView?id=cc.b2c_create_ecdn_notification_destination.htm&release=264.0.0&type=5)**  
    Register a webhook destination that receives eCDN notification payloads for your B2C Commerce storefront, such as a Slack incoming webhook or a custom HTTPS endpoint. A destination is reusable across multiple notification rules and across zones.
- **[Create a Notification Rule](https://help.salesforce.com/s/articleView?id=cc.b2c_create_ecdn_notification_rule.htm&release=264.0.0&type=5)**  
    Create a notification rule to bind a webhook destination to one or more eCDN zones for your B2C Commerce storefront and control whether delivery is enabled. Toggling a rule off pauses delivery without deleting the rule.
- **[Set Up PCI Compliance Alerts](https://help.salesforce.com/s/articleView?id=cc.b2c_set_up_ecdn_pci_alerts.htm&release=264.0.0&type=5)**  
    Get alerted when an eCDN Logpush job fails on a zone that carries PCI-scoped traffic for your B2C Commerce storefront. Wiring a notification rule to your SIEM or on-call tool lets you detect a stalled PCI log stream before the audit window expires.
- **[Manage Notification Rules](https://help.salesforce.com/s/articleView?id=cc.b2c_manage_ecdn_notification_rules.htm&release=264.0.0&type=5)**  
    Pause, resume, edit, or delete the eCDN notification rules that target a zone on your B2C Commerce storefront. The Notifications table shows every rule that targets the current zone, along with the destination it delivers to, the full zone list, and an Enabled toggle.