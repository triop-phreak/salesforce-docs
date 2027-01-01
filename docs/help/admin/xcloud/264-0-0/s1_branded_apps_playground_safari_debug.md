---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83122478cc4ab6eef325d44fb0a720438bf4db114b371a4a1aab29d2030471ef
title: Debug a Mobile Component (Safari)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/s1_branded_apps_playground_safari_debug.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.s1_branded_apps_playground_safari_debug.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 536d073dacf31360590aec121a4c4460f6ce19c9a4b6fd405dac2fb8f1a26326
description: Use the virtual device builds to debug your Experience site app.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Debug a Mobile Component (Safari)

Use the virtual device builds to debug your Experience site app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Starter</strong></td></tr></tbody></table>

1. On your desktop development machine, select **Safari** | **Develop** | **Simulator - \[device\] - \[version\]**, where **\[device\]** is the simulated hardware and **\[version\]** is the operating system installed on it.
    
    Simulator - iPhone 11 Pro - iOS 13.3 (17C45)
2. Select **Automatically Show Web Inspector for JS Contexts**.
    
    When you interact with your component in the simulated device environment, a new Web Inspector window opens. Use Web Inspector to debug your component in the same way you debug it in Safari running on your desktop.
    
    To learn more about Safari Web Inspector, see [Enabling Web Inspector](https://webkit.org/web-inspector/enabling-web-inspector/).