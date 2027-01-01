---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53efeee5789b2a8b6f359ea7b72ad21cfdb51f730b7a39a3dde047a0559569af
title: Disable Lightning Web Security for Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_disable_lightning_web_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_disable_lightning_web_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1331b9971d5df02da134119378188c6c047d70b0b85c37ddd60d5b0ef4d6d7ff
description: Lightning Web Security secures your Lightning web components. To customize Advertising Sales Management, you must first disable Lightning Web Security.
products:
  - Media
release: "264"
---
# Disable Lightning Web Security for Advertising Sales Management

Lightning Web Security secures your Lightning web components. To customize Advertising Sales Management, you must first disable Lightning Web Security.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. Go to **Settings** and click **Setup**.
2. In Quick Find, search for and click **Session Settings** under **Security**.
3. Under **Lightning Web Security**, deselect **Use Lightning Web Security for Lightning web components and Aura components**.
4. Save your changes.
5. Refresh the application cache by going to **App Launcher | Vlocity CMT Administration | Maintenance Jobs**.