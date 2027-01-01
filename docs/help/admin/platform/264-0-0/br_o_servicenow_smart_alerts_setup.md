---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abeae94ecbc2c3f1bee08ff6a90c7df07e6b36169f666db2d6510a0ffea7267f
title: Set Up Smart Alerts for ServiceNow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_servicenow_smart_alerts_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_smart_alerts_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b7343a43c03f4467cbaaf0e5c9d9d019bac62255e57abf630cb1ffa0124e2c3
description: Get notified of specific changes in your ServiceNow SaaS data and metadata when you define rules for Backup & Recover Smart Alerts to monitor that data. Set a percentage change threshold to minimize false positives and proactively detect unwanted schema modifications.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Set Up Smart Alerts for ServiceNow

Get notified of specific changes in your ServiceNow SaaS data and metadata when you define rules for Backup & Recover Smart Alerts to monitor that data. Set a percentage change threshold to minimize false positives and proactively detect unwanted schema modifications.

Users with write privileges, Master Admin and Admin, can create Smart Alerts.

1. Select the backup service you want to add an alert to.
2. Select the Smart Alerts tab.
3. Click on Add Alert and enter:
    
    - Table Name: Search for a specific table.
    - Action: Select action.
    - When: Select filters.
4. Click Save.
5. Confirm the alert was added to the alerts list.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Smart Alerts are sent to all active users of the business unit or of the account.