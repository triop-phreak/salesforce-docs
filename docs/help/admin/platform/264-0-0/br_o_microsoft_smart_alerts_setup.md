---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15c0f43d08e7d56972d49f48bf975aa76f0190c88d736f62926f05bf6ba7a73a
title: Set Up Smart Alerts for Dynamics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_microsoft_smart_alerts_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_microsoft_smart_alerts_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9835b706250787b7f8ed48e905fad751bc7d30ed7a978b68f490de4af140a6ae
description: Get notified of specific changes in your Dynamics SaaS data and metadata when you define rules for Backup & Recover Smart Alerts to monitor that data. Set a percentage change threshold to minimize false positives and proactively detect unwanted schema modifications.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Set Up Smart Alerts for Dynamics

Get notified of specific changes in your Dynamics SaaS data and metadata when you define rules for Backup & Recover Smart Alerts to monitor that data. Set a percentage change threshold to minimize false positives and proactively detect unwanted schema modifications.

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