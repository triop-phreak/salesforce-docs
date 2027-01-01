---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f480575139209386e349c7cfe30c3e01ec27bf757ee8f75fe01d14b52c0365b
title: Upgrade to the Latest Marketing Cloud Connect Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_upgrade_to_the_latest_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_upgrade_to_the_latest_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a610711195d93c70573982e525190ee1d151cfee2140bca455eda60eaa762ba
description: To make sure that you have the most recent features and bug fixes before each release, we automatically update the managed package in your production org to the previously released version. In addition, your non-production org is upgraded to the newest version when the managed package is released. This process provides you with a full release cycle to test the new package before we auto-update your production org.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Upgrade to the Latest Marketing Cloud Connect Release

To make sure that you have the most recent features and bug fixes before each release, we automatically update the managed package in your production org to the previously released version. In addition, your non-production org is upgraded to the newest version when the managed package is released. This process provides you with a full release cycle to test the new package before we auto-update your production org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)

Note These dates are subject to change. Some features are made available to your org within a week of the release, while some fixes and enhancements are delivered between releases.

Upcoming Package Upgrades     
| Marketing Cloud Engagement Release | Supported API Version | Marketing Cloud Engagement Release Date | Non-Production Environment Package Upgrade | Production Environment Package Upgrade |
| --- | --- | --- | --- | --- |
| Spring ’24 (248) | 59.0 | February 16–March 8, 2024 | March 10, 2024 | March 30, 2024 |
| Summer ’24 (250) | 60.0 | June 7–28, 2024 | July 13, 2024 | August 3, 2024 |
| Winter ’25 (252) | 61.0 | October 5–25, 2024 | October 26, 2024 | April 19, 2025 |
| Spring ’25 (254) | 62.0 | February 22–March 14, 2025 | April 5, 2025 | April 19, 2025 |
| Summer ’25 (256) | 63.0 | June 7–July 11, 2025 | July 12, 2025 | July 26, 2025 |
| Winter ’26 (258) | 64.0 | September 12–November 1, 2025 | January 10, 2026 | Excluded |
| Spring ’26 (260) | 65.0 | January 16–February 27, 2026 | March 7, 2026 | March 21, 2026 |
| Summer ’26 (262) | 66.0 | May 15–June 19, 2026 | July 19, 2026 | August 1, 2026 |
| Winter ’27 (264) | 67.0 | September 18–October 16, 2026 | October 24, 2026 | December 5, 2026 |
| Spring ’27 (266) | 68.0 | January 15–February 26, 2027 | March 6, 2027 | March 20, 2027 |

After a major Marketing Cloud Engagement release, your developer, trial, demo, and sandbox orgs are upgraded to the latest version. Use these orgs to test the new version before the update is applied to your production org. The supported Salesforce API version for Marketing Cloud Connect is updated to the next version 2–3 weeks after the Production environment package upgrade. For example, the version supported in Summer ’25 (256) is 63.0.

If you have Salesforce admin permissions, you can manually upgrade the package by completing these steps.

1. Review the latest features and considerations.
2. [Install the managed package in Sales Cloud and Service Cloud](https://help.salesforce.com/s/articleView?id=mktg.mc_co_install_marketing_cloud_connect.htm&release=264.0.0&type=5 "Install the Marketing Cloud Connect for Marketing Cloud Engagement managed package in your account.").
3. [Make sure that the IP range allowlist has up-to-date information](https://help.salesforce.com/s/articleView?id=mktg.mc_co_add_ip_addresses_to_allowlist.htm&release=264.0.0&type=5 "If you didn’t use the Marketing Cloud Connect Setup Wizard, follow these steps to manually add IP addresses to your allowlist. The allowlist identifies them as safe and grants access to trusted networks, allowing Marketing Cloud Connect for Marketing Cloud Engagement to communicate across networks.").
    
    We recommend that you use [tenant-specific endpoints (TSEs)](https://help.salesforce.com/s/articleView?id=000392227&type=1&language=en_US) for all new managed package and Marketing Cloud Connect integrations. The addresses in this document apply to only existing customers who use legacy connections.

#### See Also

- [Marketing Cloud Release Notes](https://help.salesforce.com/s/articleView?id=release-notes.rn_marketing_engagement.htm&language=en_US)