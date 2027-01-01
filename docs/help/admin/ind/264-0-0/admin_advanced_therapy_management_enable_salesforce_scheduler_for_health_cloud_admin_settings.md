---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d0ed11b532b742b69a8f09c8404a21c45dff9c2e0efdc196965077ae2e7a323
title: Enable Salesforce Scheduler Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_enable_salesforce_scheduler_for_health_cloud_admin_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_enable_salesforce_scheduler_for_health_cloud_admin_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7281b3ea97c79b26aeca6001342174399c5766e08a93376f6aba74c107c3524f
description: Define the availabilities of service resources for work at a service territory by associating shifts with work types. To do this, you must first enable the Salesforce Scheduler for Health Cloud setting.
products:
  - Life Sciences
release: "264"
---
# Enable Salesforce Scheduler Settings

Define the availabilities of service resources for work at a service territory by associating shifts with work types. To do this, you must first enable the Salesforce Scheduler for Health Cloud setting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121638e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121638e66 ">To access Multi-Step Scheduling features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121638e66 ">
              <p>Multi-Step Scheduling permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Multi-Step Scheduling
                features</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Make sure to leave the Schedule Appointments Using Engagement Channels setting disabled. Advanced Therapy Management does not support multi-step scheduling with Engagement Channels.

1. From Setup, in the Quick Find box, enter Salesforce Scheduler, and then select Salesforce Scheduler Settings.
2. Enable **Salesforce Scheduler for Health Cloud and Life Sciences Cloud**.