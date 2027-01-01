---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c698000f8aac976b86d60e0b50ee6acfeae05980be200fb0b6994cacc541799
title: Assign Operating Hours to Service Territories, Service Territory Members, and Work Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_assign_oh.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_assign_oh.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c56eab6e37bde0b2bdb3c5a8089e1f855fae07703420c50dea2c377fef9bbfa
description: Assign operating hours to a work type, service territory, or service territory member using the Operating Hours field on the respective record page.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Assign Operating Hours to Service Territories, Service Territory Members, and Work Types

Assign operating hours to a work type, service territory, or service territory member using the Operating Hours field on the respective record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. On a work type, service territory, or service territory member record page, edit the Operating Hours field.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_tip.png)
    
    Tip You can navigate to a service territory member record in any of these ways:
    
    - On the service resource record page, find the Service Territories related list, then click the member number.
    - On the service territory record page, find the Service Territory Members related list, then click the member number for the territory member.
2. Select a set of operating hours from the list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note If you have a set of operating hours with concurrent time slots, assign it to the service territory member. If you assign it to a work type or service territory, the concurrent time slots aren’t available during appointment scheduling.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note If you don’t assign operating hours to a service territory member, it automatically uses its service territory’s operating hours. And if you don’t assign operating hours to a work type, it’s considered to be always available.
3. Save your changes.