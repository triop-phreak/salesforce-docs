---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 506791a8185d2dde4b918183909a4eef41d6d91fa1438c5291d4c25fe5f5c885
title: Configure Related Lists for Salesforce Scheduler Object Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_admin_config_related_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_admin_config_related_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8550d871dfcbe23d561720362dd7661ceb1319412e3306bff01a96910c683d50
description: Configure related lists for Salesforce Scheduler objects so that Salesforce Scheduler users can easily access more details related to an object record. For example, after you create a service territory, from the Service Territory Members related list, you can assign a service resource to the service territory. And from the Service Territory Work Types related list, you can assign a work type to the service territory.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Configure Related Lists for Salesforce Scheduler Object Page Layouts

Configure related lists for Salesforce Scheduler objects so that Salesforce Scheduler users can easily access more details related to an object record. For example, after you create a service territory, from the Service Territory Members related list, you can assign a service resource to the service territory. And from the Service Territory Work Types related list, you can assign a work type to the service territory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Page layouts in newer Salesforce orgs might already have the relevant related lists. However, if you’re configuring Salesforce Scheduler in an old Salesforce org, perform these steps to add the relevant related lists to the Service Territory and Service Resource object page layouts.

1. From Setup, open **Object Manager**.
2. In the Quick Find box, enter Service Territory, and then select **Service Territory**.
3. Click **Page Layouts**, and then select **Service Territory Layout**.
4. On the palette, select **Related Lists**.
5. Drag Service Territory Members and Service Territory Work Types on the Related Lists section of the page.
6. Save your changes.
7. Repeat steps 2 through 6 to add Absences, Appointments, Service Territories, and Skills to the Service Resource object page layout.
8. Repeat steps 2 through 6 to add Resource Preferences to the Person Account object page layout.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note Add the Resource Preferences related list to Person Account if you want to use the Include Only Required Service Resources or Ignore Excluded Service Resources scheduling policy rules.