---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92cd48d69e6fe028a6b1b4ac9f3330cb2ec48da972d811d4033d2633ad528994
title: Enable Maps and Location Services in Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_provide_maps.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_provide_maps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87c70979e77ecdb41ec1ab1a5102fefeee9be490881be7f89cda796df3391b43
description: Salesforce Scheduler uses maps and location services to search for appointment locations (service territories).
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Enable Maps and Location Services in Salesforce Scheduler

Salesforce Scheduler uses maps and location services to search for appointment locations (service territories).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Maps, select **Maps and Location Settings**, and then select **Edit**.
2. Select **Enable Maps and Location Services (powered by Google)**.
3. Select **Enable autocomplete on standard address fields (Lightning Experience and mobile app only)**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note You can only select this option after you’ve selected the **Enable Maps and Location Services (powered by Google)** option.
4. Save your changes.
5. From Setup, in the Quick Find box, enter Data Integration, and then select **Data Integration Rules**.
6. Click **Geocodes for Service Territory Address**, and then click **Edit Rule Settings**.
7. Select **Update all records (recommended)**.
8. Save your changes.