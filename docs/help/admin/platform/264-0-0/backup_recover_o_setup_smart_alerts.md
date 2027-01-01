---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d663f408e78c589f8d1d70d2d03f6e2282ad1f996ae7c5a139ad193aabf99e09
title: Set Up Smart Alerts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_setup_smart_alerts.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_setup_smart_alerts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e433b000432936fba7c995e20e6d6ed9ea5a32fb7e28346aa7d0c48d4c99adf4
description: Get notified of specific changes in your Salesforce SaaS data and metadata when you define rules for Backup & Recover Smart Alerts to monitor that data. Set a percentage change threshold to minimize false positives and proactively detect unwanted schema modifications.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Set Up Smart Alerts

Get notified of specific changes in your Salesforce SaaS data and metadata when you define rules for Backup & Recover Smart Alerts to monitor that data. Set a percentage change threshold to minimize false positives and proactively detect unwanted schema modifications.

Users with write privileges, Master Admin and Admin, can create Smart Alerts.

1. Select the backup service you want to add an alert to.
2. Select the Smart Alerts tab.
3. Click on Add Alert and enter:
    
    - Object Name: Search for specific object.
    - Action: Select action.
    - When: Select filters.
4. Click Save.
5. Confirm the alert was added to the alerts list.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Smart Alerts are sent to all active users of the business unit or of the account.