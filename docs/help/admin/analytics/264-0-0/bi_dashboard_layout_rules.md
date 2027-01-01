---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f553027b1fcdf2e7f8b93ccaad2cf16e26bb7b905297e69030bb7a6b985771f8
title: Rules for Choosing a Layout for a Device
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_layout_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_layout_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c238f62788c8fd0a08dee1e9a9a1ff4be4b3492428f8cf829d56d593be04444c
description: If multiple layouts are defined for a dashboard, CRM Analytics chooses the optimal layout when displaying the dashboard on a device. To determine the optimal layout, CRM Analytics uses the device properties specified for each layout.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Rules for Choosing a Layout for a Device

If multiple layouts are defined for a dashboard, CRM Analytics chooses the optimal layout when displaying the dashboard on a device. To determine the optimal layout, CRM Analytics uses the device properties specified for each layout.

CRM Analytics uses the following rules when determining which layout to use for a device.

- A layout is eligible for use when the device accessing the dashboard meets all the device properties set in the Layout panel.
- If more than one layout is eligible, the one with the most device properties set is used. If there’s a tie, the most recently defined layout is used.
- If no layouts are eligible with the device, the first defined layout is used.